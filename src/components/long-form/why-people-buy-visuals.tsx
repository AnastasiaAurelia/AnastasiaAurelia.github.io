import { useMemo, useState, type ReactNode } from 'react'
import {
  STRONG_RECRUITING,
  STRONG_RECRUITING_ADS,
  STRONG_STAGE_LABELS,
  breakevenHonestRetention,
  breakevenReach,
  cac,
  campaignProfit,
  cohortCumulative,
  compareStyles,
  crossoverPeriod,
  expectedPurchases,
  expectedSurplus,
  firstPurchasePayback,
  funnelCounts,
  funnelRate,
  honestThreshold,
  ltv,
  pressureAdvantage,
  purchaseDecision,
  repeatShare,
  reservationPrice,
  reservationPriceInfo,
  stageLeverage,
  stageRatesFromCounts,
  valuePerProspect,
  type HonestThresholdStatus,
  type PurchaseDecision,
  type Regime,
  type ReservationStatus,
} from '@/lib/why-people-buy-math'
import {
  AXIS_LABEL,
  ChartFrame,
  ControlGrid,
  Figure,
  Legend,
  NOTE,
  ResetButton,
  SliderField,
  Stat,
  StatGrid,
  TICK,
  Toggle,
  boxSwatch,
  fmtPct,
  fmtUsdShort,
  lineSwatch,
  linear,
  niceTicks,
  useContainerWidth,
} from './chart-kit'
import { WHY_PEOPLE_BUY_FIGURE_NUMBERS as NUM } from './why-people-buy-visual-ids'

/**
 * Native figures and calculators for "Why People Buy: The Economics of the Second Sale".
 * Every number is computed live from src/lib/why-people-buy-math.ts, which is checked case by case
 * against the private Python reference model (70-case parity fixture). Defaults reproduce the
 * article's worked examples, which use ILLUSTRATIVE inputs chosen by the author — none of them is
 * a measured sales statistic. The only source data shown are Strong's (1925) recruiting counts.
 */

/* ----------------------------------------------------------------------------- formatting */

const usd2 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 })
const usd0 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

/** $1,234.56 with a true minus sign for negatives. */
export function fmtMoney(v: number): string {
  if (!Number.isFinite(v)) return '—'
  const s = usd2.format(Math.abs(v))
  return v < -0.004 ? `−${s}` : s
}
function fmtMoney0(v: number): string {
  if (!Number.isFinite(v)) return '—'
  const s = usd0.format(Math.abs(v))
  return v < -0.5 ? `−${s}` : s
}
function fmtSigned(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (Math.abs(v) < 0.005) return fmtMoney(0)
  return v > 0 ? `+${fmtMoney(v)}` : fmtMoney(v)
}
/** Signed money for result cards: exact cents below $1M, compact ($199.4M) above, so cards never overflow. */
function fmtSignedCard(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (Math.abs(v) < 1e6) return fmtSigned(v)
  const a = Math.abs(v) / 1e6
  const s = a >= 100 ? a.toFixed(1) : a.toFixed(2)
  return `${v > 0 ? '+' : '−'}$${s.replace(/\.?0+$/, '')}M`
}
function fmtMoneyCard(v: number): string {
  if (!Number.isFinite(v)) return '—'
  return Math.abs(v) < 1e6 ? fmtMoney(v) : fmtSignedCard(v).replace(/^\+/, '')
}
function fmtCount(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (Math.abs(v) >= 100) return Math.round(v).toLocaleString('en-US')
  return (Math.round(v * 10) / 10).toLocaleString('en-US')
}
const fmtInt = (v: number) => Math.round(v).toLocaleString('en-US')
const fmtUsdField = (v: number) => fmtMoney(v)

/** Inline badge stating what kind of numbers a figure shows. */
function KindBadge({ children }: { children: ReactNode }) {
  return (
    <p className="label-mono mb-4 inline-block rounded-sm border border-line-strong px-2 py-1 text-ink-muted">{children}</p>
  )
}
const ILLUSTRATIVE = 'Model · illustrative inputs — not measured sales statistics'

function Toolbar({ children }: { children: ReactNode }) {
  return <div className="mb-5 flex flex-wrap items-center gap-3">{children}</div>
}

/* =========================================================== Figure 1: buying formula (static) */

function BuyingFormulaDiagram() {
  const [ref, width] = useContainerWidth()
  const nodes = ['Want', 'Commodity', 'Trade name', 'Purchase', 'Satisfaction?']
  const horizontal = width >= 576
  const label =
    "Strong's buying formula: want, commodity, trade name, purchase, then satisfaction or dissatisfaction. Reasons (adequacy) and pleasant feelings support the commodity and trade-name steps. A return arrow from satisfaction back to want marks the repeat order; each arrow carries a probability tag."
  return (
    <Figure
      idPrefix="wpb-formula"
      number={NUM['buying-formula-diagram']}
      title="Strong’s buying formula, read as a chain of chances"
      evidence={['CONCEPTUAL', 'SYNTHESIS']}
      note={
        <>
          Redrawn from the structure of Strong’s Fig. 1 (1925, ch. II). The return arrow and the probability tags p₁…p₄
          are this article’s reading, not Strong’s.
        </>
      }
    >
      <KindBadge>Source structure + synthesis</KindBadge>
      <div ref={ref} className="w-full">
        {horizontal ? (
          <FormulaHorizontal width={width} nodes={nodes} label={label} />
        ) : (
          <FormulaVertical width={width} nodes={nodes} label={label} />
        )}
      </div>
    </Figure>
  )
}

function FormulaHorizontal({ width, nodes, label }: { width: number; nodes: string[]; label: string }) {
  const h = 250
  const pad = 12
  const gap = 18
  const bw = (width - 2 * pad - gap * (nodes.length - 1)) / nodes.length
  const by = 110
  const bh = 44
  const x = (i: number) => pad + i * (bw + gap)
  const fs = bw < 120 ? 12 : 14
  return (
    <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={label} className="block max-w-full">
      <defs>
        <marker id="wpb-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="fill-ink-muted" />
        </marker>
      </defs>
      {/* supports: reasons and feelings over commodity + trade name */}
      {[1, 2].map((i) => (
        <g key={i}>
          <path
            d={`M ${x(i) + bw * 0.25} ${by} C ${x(i) + bw * 0.25} ${by - 40}, ${x(i) + bw * 0.75} ${by - 40}, ${x(i) + bw * 0.75} ${by}`}
            fill="none"
            className="stroke-ink-muted"
            strokeDasharray="3 4"
            strokeWidth={1.5}
          />
        </g>
      ))}
      <text x={x(1) + bw / 2} y={by - 50} textAnchor="middle" className={NOTE}>
        Reasons (adequacy)
      </text>
      <text x={x(2) + bw / 2} y={by - 50} textAnchor="middle" className={NOTE}>
        Pleasant feelings
      </text>
      {nodes.map((n, i) => (
        <g key={n}>
          <rect x={x(i)} y={by} width={bw} height={bh} rx={3} className={i === 4 ? 'fill-accent-soft stroke-accent' : 'fill-paper stroke-line-strong'} strokeWidth={1.5} />
          <text x={x(i) + bw / 2} y={by + bh / 2} textAnchor="middle" dominantBaseline="middle" className="fill-ink" fontSize={fs}>
            {n}
          </text>
          {i < nodes.length - 1 ? (
            <>
              <line x1={x(i) + bw} y1={by + bh / 2} x2={x(i + 1) - 2} y2={by + bh / 2} className="stroke-ink-muted" strokeWidth={1.5} markerEnd="url(#wpb-arrow)" />
              <text x={x(i) + bw + gap / 2} y={by + bh + 16} textAnchor="middle" className={TICK}>
                p{['₁', '₂', '₃', '₄'][i]}
              </text>
            </>
          ) : null}
        </g>
      ))}
      {/* return arrow: satisfaction -> want (repeat order) */}
      <path
        d={`M ${x(4) + bw / 2} ${by + bh} L ${x(4) + bw / 2} ${by + bh + 50} L ${x(0) + bw / 2} ${by + bh + 50} L ${x(0) + bw / 2} ${by + bh + 4}`}
        fill="none"
        className="stroke-accent"
        strokeDasharray="6 4"
        strokeWidth={1.8}
        markerEnd="url(#wpb-arrow)"
      />
      <text x={(x(0) + x(4) + bw) / 2} y={by + bh + 44} textAnchor="middle" className={NOTE}>
        repeat order (habit)
      </text>
    </svg>
  )
}

function FormulaVertical({ width, nodes, label }: { width: number; nodes: string[]; label: string }) {
  const bh = 38
  const gap = 26
  const top = 10
  const bw = Math.min(200, width - 120)
  const bx = 40
  const h = top + nodes.length * bh + (nodes.length - 1) * gap + 16
  const y = (i: number) => top + i * (bh + gap)
  return (
    <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={label} className="block max-w-full">
      <defs>
        <marker id="wpb-arrow-v" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="fill-ink-muted" />
        </marker>
      </defs>
      {nodes.map((n, i) => (
        <g key={n}>
          <rect x={bx} y={y(i)} width={bw} height={bh} rx={3} className={i === 4 ? 'fill-accent-soft stroke-accent' : 'fill-paper stroke-line-strong'} strokeWidth={1.5} />
          <text x={bx + bw / 2} y={y(i) + bh / 2} textAnchor="middle" dominantBaseline="middle" className="fill-ink" fontSize={13}>
            {n}
          </text>
          {i < nodes.length - 1 ? (
            <>
              <line x1={bx + bw / 2} y1={y(i) + bh} x2={bx + bw / 2} y2={y(i + 1) - 2} className="stroke-ink-muted" strokeWidth={1.5} markerEnd="url(#wpb-arrow-v)" />
              <text x={bx + bw / 2 + 8} y={y(i) + bh + gap / 2 + 4} className={TICK}>
                p{['₁', '₂', '₃', '₄'][i]}
              </text>
            </>
          ) : null}
        </g>
      ))}
      {/* side bracket: reasons + feelings support commodity and trade name */}
      <line x1={bx + bw + 10} y1={y(1) + 4} x2={bx + bw + 10} y2={y(2) + bh - 4} className="stroke-ink-muted" strokeDasharray="3 4" strokeWidth={1.5} />
      <text x={bx + bw + 16} y={y(1) + bh / 2 + 4} className={TICK}>
        reasons
      </text>
      <text x={bx + bw + 16} y={y(2) + bh / 2 + 4} className={TICK}>
        feelings
      </text>
      <path
        d={`M ${bx} ${y(4) + bh / 2} L ${bx - 22} ${y(4) + bh / 2} L ${bx - 22} ${y(0) + bh / 2} L ${bx - 2} ${y(0) + bh / 2}`}
        fill="none"
        className="stroke-accent"
        strokeDasharray="6 4"
        strokeWidth={1.8}
        markerEnd="url(#wpb-arrow-v)"
      />
      <text x={bx - 28} y={(y(0) + y(4)) / 2 + bh / 2} textAnchor="middle" className={TICK} transform={`rotate(-90 ${bx - 28} ${(y(0) + y(4)) / 2 + bh / 2})`}>
        repeat order
      </text>
    </svg>
  )
}

/* =========================================================== Figure 2 / I1: purchase decision */

const I1_DEFAULTS = { q: 0.6, vs: 120, vf: 10, p: 90, g: 0, h: 15, compare: 'off' }

const DECISION_WORD: Record<PurchaseDecision, string> = { BUY: 'Buy', DECLINE: 'Decline', INDIFFERENT: 'Indifferent' }
const DECISION_TEXT: Record<PurchaseDecision, string> = {
  BUY: 'Buy (expected surplus > 0)',
  DECLINE: 'Decline (expected surplus < 0)',
  INDIFFERENT: 'Indifferent (expected surplus = 0)',
}

/** R2 (review finding M2): every reservation-price state has its own wording; never a misleading $0, NaN or ∞. */
const RESERVATION_VIEW: Record<ReservationStatus, (v: number | null) => { value: string; sub: string; aria: string }> = {
  FINITE: (v) => ({ value: fmtMoneyCard(v as number), sub: 'Highest price this buyer will pay.', aria: fmtMoney(v as number) }),
  ZERO: () => ({
    value: fmtMoney(0),
    sub: 'Indifferent only if the goods are free; any positive price is declined.',
    aria: 'exactly $0 (indifferent at a zero price only)',
  }),
  NO_ACCEPTABLE_PRICE: () => ({
    value: 'None',
    sub: 'No acceptable price: the buyer declines even if the goods are free.',
    aria: 'none (declines even at a zero price)',
  }),
  PRICE_INDEPENDENT_BUY: () => ({
    value: 'Any price',
    sub: 'Price cancels out (certain failure, full refund) and V₀ exceeds the hassle: buys at every price.',
    aria: 'not defined; price cancels out and the buyer buys at every price',
  }),
  PRICE_INDEPENDENT_DECLINE: () => ({
    value: 'None',
    sub: 'Price cancels out (certain failure, full refund) and the hassle exceeds V₀: declines at every price.',
    aria: 'not defined; price cancels out and the buyer declines at every price',
  }),
  PRICE_INDEPENDENT_INDIFFERENT: () => ({
    value: 'Any price',
    sub: 'Price cancels out (certain failure, full refund) and V₀ equals the hassle: indifferent at every price.',
    aria: 'not defined; price cancels out and the buyer is indifferent at every price',
  }),
}

function PurchaseDecisionCalculator() {
  const [s, setS] = useState(I1_DEFAULTS)
  const set = (k: keyof typeof I1_DEFAULTS) => (v: number | string) => setS((o) => ({ ...o, [k]: v }))
  const surplus = expectedSurplus(s.q, s.vs, s.vf, s.p, s.g, s.h)
  const decision = purchaseDecision(s.q, s.vs, s.vf, s.p, s.g, s.h)
  const pInfo = reservationPriceInfo(s.q, s.vs, s.vf, s.g, s.h)
  const pStar = pInfo.value
  const pTrusted = reservationPrice(0.9, s.vs, s.vf, 0, 0)
  const pStarView = RESERVATION_VIEW[pInfo.status](pInfo.value)
  const pMax = 1000
  const series = useMemo(() => {
    const pts: [number, number][] = []
    for (let i = 0; i <= 100; i++) {
      const p = (pMax * i) / 100
      pts.push([p, expectedSurplus(s.q, s.vs, s.vf, p, s.g, s.h)])
    }
    return pts
  }, [s.q, s.vs, s.vf, s.g, s.h])
  const decisionClass = decision === 'BUY' ? 'text-accent' : decision === 'DECLINE' ? 'text-ink' : 'text-ink-muted'
  return (
    <Figure
      idPrefix="wpb-purchase"
      number={NUM['purchase-decision-calculator']}
      kind="Interactive"
      title="Would this buyer buy? Expected surplus, reservation price and the money-back guarantee"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Equation 1: S = qV₁ + (1−q)(V₀ + gp − h<sub>eff</sub>) − p, where h<sub>eff</sub> = h if g &gt; 0 and 0 if g = 0;
          p* solves S = 0 where such a nonnegative price exists. Defaults are the article’s illustrative example
          (V₁ = $120, V₀ = $10, q = 60%). Beliefs are taken as given; a refund the buyer doubts should be entered as a smaller g.
        </>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <Toggle
          label="Compare with a trusted store"
          value={s.compare}
          onChange={set('compare')}
          options={[
            { value: 'off', label: 'This store only' },
            { value: 'on', label: 'Compare: trusted store (q = 90%, no refund)' },
          ]}
        />
        <ResetButton onClick={() => setS(I1_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Belief the goods will satisfy (q)" value={s.q} min={0} max={1} step={0.01} onChange={set('q')} format={fmtPct} inputScale={100} unit="%" />
        <SliderField label="Value if satisfactory (V₁)" value={s.vs} min={0} max={1000} step={5} onChange={set('vs')} format={fmtUsdField} unit="$" />
        <SliderField label="Value if not (V₀)" value={s.vf} min={0} max={500} step={5} onChange={set('vf')} format={fmtUsdField} unit="$" />
        <SliderField label="Price (p)" value={s.p} min={0} max={1000} step={1} onChange={set('p')} format={fmtUsdField} unit="$" />
        <SliderField
          label="Refund if dissatisfied (g)"
          value={s.g}
          min={0}
          max={1}
          step={0.05}
          onChange={set('g')}
          format={(v) => `${fmtPct(v, 0)} of the price`}
          inputScale={100}
          unit="%"
          hint="100% = full money back if not satisfied."
        />
        <SliderField
          label="Hassle of claiming the refund (h)"
          value={s.h}
          min={0}
          max={200}
          step={1}
          onChange={set('h')}
          format={fmtUsdField}
          unit="$"
          hint={s.g > 0 ? 'Paid only if the goods disappoint and the refund is claimed.' : 'No effect right now: it applies only when a refund is offered (g > 0).'}
        />
      </ControlGrid>
      <StatGrid cols={s.compare === 'on' ? 4 : 3} className="mt-6">
        <Stat label="Expected surplus S" value={fmtSignedCard(surplus)} />
        <Stat label="Decision" value={<span className={decisionClass} data-testid="i1-decision" data-decision={decision}>{DECISION_WORD[decision]}</span>} sub={DECISION_TEXT[decision]} emphasis={decision === 'BUY'} />
        <Stat
          label="Reservation price p*"
          value={<span data-testid="i1-pstar" data-status={pInfo.status}>{pStarView.value}</span>}
          sub={pStarView.sub}
        />
        {s.compare === 'on' ? (
          <Stat
            label="Trusted store p* (q = 90%)"
            value={pTrusted === null ? '—' : fmtMoney(pTrusted)}
            sub={pTrusted !== null && pStar !== null ? `Difference vs this store: ${fmtSigned(pTrusted - pStar)}` : undefined}
          />
        ) : null}
      </StatGrid>
      <ChartFrame
        label={`Expected surplus against price from $0 to $1,000. At the current price ${fmtMoney(s.p)} the surplus is ${fmtSigned(surplus)}; the reservation price is ${pStarView.aria}.`}
        height={(w) => (w < 480 ? 220 : 260)}
      >
        {(w, h) => {
          const m = { l: 58, r: 14, t: 14, b: 34 }
          const ys = series.map((d) => d[1])
          const lo = Math.min(0, ...ys)
          const hi = Math.max(0, ...ys)
          const span = hi - lo || 1
          const x = linear(0, pMax, m.l, w - m.r)
          const y = linear(lo - span * 0.05, hi + span * 0.05, h - m.b, m.t)
          const pts = series.map(([p, v]) => `${x(p)},${y(v)}`).join(' ')
          return (
            <>
              {niceTicks(lo, hi, 4).map((t) => (
                <g key={`y${t}`}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtUsdShort(t)}
                  </text>
                </g>
              ))}
              {niceTicks(0, pMax, w < 480 ? 3 : 5).map((t) => (
                <text key={`x${t}`} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {fmtUsdShort(t)}
                </text>
              ))}
              <polyline points={pts} fill="none" className="stroke-accent" strokeWidth={2.5} />
              <line x1={x(s.p)} x2={x(s.p)} y1={m.t} y2={h - m.b} className="stroke-ink" strokeDasharray="4 3" strokeWidth={1.5} />
              {pStar !== null && pStar <= pMax ? <circle cx={x(pStar)} cy={y(0)} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} /> : null}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                price p
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Expected surplus S at each price' },
          { swatch: lineSwatch('stroke-ink', '4 3'), label: 'Current price' },
          { swatch: boxSwatch('bg-accent'), label: 'Reservation price p* (S = 0)' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 3: Strong's funnel (static) */

const STRONG_RATES = stageRatesFromCounts([...STRONG_RECRUITING])

function BarChart({
  labels,
  counts,
  rates,
  ariaLabel,
  logScale,
}: {
  labels: string[]
  counts: number[]
  rates: (number | null)[]
  ariaLabel: string
  logScale: boolean
}) {
  return (
    <ChartFrame label={ariaLabel} height={(w) => labels.length * (w < 480 ? 46 : 40) + 34}>
      {(w, h) => {
        const narrow = w < 480
        const labelW = narrow ? 0 : 150
        const rowH = narrow ? 46 : 40
        const m = { l: labelW + 6, r: 12, t: 6, b: 28 }
        const maxV = Math.max(10, ...counts)
        const lo = 1
        const scale = logScale
          ? (v: number) => (Math.log10(Math.max(lo, v)) / Math.log10(maxV * 1.15)) * (w - m.l - m.r)
          : (v: number) => (Math.max(0, v) / (maxV * 1.15)) * (w - m.l - m.r)
        const ticks = logScale
          ? [1, 10, 100, 1000, 10000, 100000].filter((t) => t <= maxV * 1.15)
          : niceTicks(0, maxV, narrow ? 3 : 5)
        return (
          <>
            {ticks.map((t) => (
              <g key={t}>
                <line x1={m.l + scale(t)} x2={m.l + scale(t)} y1={m.t} y2={h - m.b} className="stroke-line" strokeWidth={1} />
                <text x={m.l + scale(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t >= 1000 ? `${t / 1000}k` : t}
                </text>
              </g>
            ))}
            {counts.map((c, i) => {
              const yTop = m.t + i * rowH
              const barY = narrow ? yTop + 18 : yTop + 8
              const bw = Math.max(2, scale(c))
              const txt = `${fmtCount(c)}${rates[i] !== null && rates[i] !== undefined ? ` · ${fmtPct(rates[i] as number)}` : ''}`
              const inside = bw > txt.length * 7 + 12
              return (
                <g key={labels[i]}>
                  {narrow ? (
                    <text x={m.l} y={yTop + 12} className={TICK}>
                      {labels[i]}
                    </text>
                  ) : (
                    <text x={m.l - 8} y={barY + 11} textAnchor="end" className={TICK}>
                      {labels[i]}
                    </text>
                  )}
                  <rect x={m.l} y={barY} width={bw} height={22} rx={2} className={i === counts.length - 1 ? 'fill-accent' : 'fill-accent/35'} />
                  <text
                    x={inside ? m.l + bw - 6 : m.l + bw + 6}
                    y={barY + 11}
                    textAnchor={inside ? 'end' : 'start'}
                    dominantBaseline="middle"
                    className={inside && i === counts.length - 1 ? 'fill-paper text-[12px]' : 'fill-ink text-[12px]'}
                  >
                    {txt}
                  </text>
                </g>
              )
            })}
          </>
        )
      }}
    </ChartFrame>
  )
}

function StrongRecruitingFunnel() {
  const counts = [...STRONG_RECRUITING]
  const overall = funnelRate(STRONG_RATES)
  const labels = ['Replies', ...STRONG_STAGE_LABELS]
  return (
    <Figure
      idPrefix="wpb-strong"
      number={NUM['strong-recruiting-funnel']}
      title="11,983 replies, 87 survivors: the only real multistage funnel in the corpus"
      evidence={['EMPIRICAL']}
      note={
        <>
          Source data: Strong (1925), ch. I. A recruiting campaign for salesmen, not a customer funnel. Log scale. Rates are
          stage-to-stage. {STRONG_RECRUITING_ADS} advertisements produced the {fmtInt(counts[0])} replies (
          {(counts[0] / STRONG_RECRUITING_ADS).toFixed(1)} per ad; a ratio, not a stage).
        </>
      }
    >
      <KindBadge>Source data</KindBadge>
      <BarChart
        logScale
        labels={labels}
        counts={counts}
        rates={[null, ...STRONG_RATES]}
        ariaLabel={`Strong's recruiting funnel on a log scale: ${labels.map((l, i) => `${l} ${fmtInt(counts[i])}`).join(', ')}. Overall ${fmtPct(overall, 3)}.`}
      />
      <p className="mt-3 text-sm text-ink-muted">
        Overall: {fmtInt(counts[5])} of {fmtInt(counts[0])} = <span className="font-medium text-ink">{fmtPct(overall, 3)}</span> (Strong:
        “Seven-tenths of 1 per cent”).
      </p>
    </Figure>
  )
}

/* =========================================================== Figure 4 / I2: funnel leverage */

const I2_DEFAULTS = { preset: 'strong', n0: STRONG_RECRUITING[0] as number, rates: [...STRONG_RATES], deltaPts: 1, log: 'log' }
const roundStep = (v: number, step: number) => Number((Math.round(v / step) * step).toFixed(10))

function FunnelLeverageSimulator() {
  const [s, setS] = useState(I2_DEFAULTS)
  const isStrong = s.preset === 'strong'
  const labels = isStrong ? [...STRONG_STAGE_LABELS] : STRONG_STAGE_LABELS.map((_, i) => `Stage ${i + 1}`)
  const delta = s.deltaPts / 100
  const R = funnelRate(s.rates)
  const counts = funnelCounts(s.n0, s.rates)
  const final = counts[counts.length - 1]
  const lev = stageLeverage(s.rates, delta)
  const extra = s.rates.map((r, i) => {
    if (r <= 0) return null
    const b = [...s.rates]
    b[i] = Math.min(1, r + delta)
    return s.n0 * funnelRate(b) - final
  })
  const gains = lev.map((l) => l.relative_gain)
  const best = Math.max(...gains.map((g) => (g === null ? -Infinity : g)))
  const bestStages = best > 0 && Number.isFinite(best) ? lev.filter((l) => l.relative_gain !== null && Math.abs((l.relative_gain as number) - best) <= 1e-12).map((l) => labels[l.stage]) : []
  const setRate = (i: number) => (v: number) =>
    setS((o) => {
      const rates = o.preset === 'strong' ? o.rates.map((r) => roundStep(r, 0.0001)) : [...o.rates]
      rates[i] = v
      return { ...o, preset: 'custom', rates }
    })
  return (
    <Figure
      idPrefix="wpb-funnel"
      number={NUM['funnel-leverage-simulator']}
      kind="Interactive"
      title="Which rung to fix: the same percentage-point gain is worth most at the weakest stage"
      evidence={isStrong ? ['EMPIRICAL', 'FORMAL MODEL'] : ['FORMAL MODEL']}
      note={
        <>
          Equation 2 (identity): R = r₁r₂…rₙ, ∂R/∂rᵢ = R/rᵢ. The improvement is applied to one stage at a time with the others
          held fixed — a crude thought experiment, because real stages interact. The Strong preset is a recruiting funnel
          (source data), not a customer funnel.
        </>
      }
    >
      <KindBadge>{isStrong ? 'Source data: Strong (1925) recruiting funnel' : 'Custom inputs — illustrative'}</KindBadge>
      <Toolbar>
        <Toggle
          label="Funnel preset"
          value={s.preset}
          onChange={(v) => (v === 'strong' ? setS((o) => ({ ...o, preset: 'strong', n0: STRONG_RECRUITING[0], rates: [...STRONG_RATES] })) : setS((o) => ({ ...o, preset: 'custom' })))}
          options={[
            { value: 'strong', label: 'Strong 1925 recruiting funnel' },
            { value: 'custom', label: 'Custom' },
          ]}
        />
        <Toggle
          label="Chart scale"
          value={s.log}
          onChange={(v) => setS((o) => ({ ...o, log: v }))}
          options={[
            { value: 'log', label: 'Log scale' },
            { value: 'linear', label: 'Linear' },
          ]}
        />
        <ResetButton onClick={() => setS(I2_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField
          label="People entering (N₀)"
          value={s.n0}
          min={1}
          max={100000}
          step={1}
          onChange={(v) => setS((o) => ({ ...o, preset: 'custom', n0: v, rates: o.preset === 'strong' ? o.rates.map((r) => roundStep(r, 0.0001)) : o.rates }))}
          format={fmtInt}
          unit="people"
        />
        {s.rates.map((r, i) => (
          <SliderField
            key={i}
            label={`${labels[i]} (r${i + 1})`}
            value={roundStep(r, 0.0001)}
            min={0}
            max={1}
            step={0.0001}
            onChange={setRate(i)}
            format={(v) => fmtPct(v, 2)}
            inputScale={100}
            unit="%"
          />
        ))}
        <SliderField
          label="Raise one stage by (δ)"
          value={s.deltaPts}
          min={0}
          max={10}
          step={0.5}
          onChange={(v) => setS((o) => ({ ...o, deltaPts: v }))}
          format={(v) => `${v} percentage points`}
          unit="pts"
        />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Overall conversion R" value={fmtPct(R, 3)} sub={R === 0 ? 'R = 0: a stage at 0% stops everyone.' : undefined} />
        <Stat label="Final count" value={fmtCount(final)} />
        <Stat
          label={`Best stage for +${s.deltaPts} pts`}
          value={bestStages.length ? bestStages.join(' / ') : '—'}
          sub={bestStages.length ? `Output +${fmtPct(best)}` : 'No stage can improve output (δ = 0, all stages at 100%, or R = 0).'}
          emphasis={bestStages.length > 0}
        />
      </StatGrid>
      <div className="mt-6">
        <BarChart
          labels={[isStrong ? 'Replies' : 'Entering', ...labels]}
          counts={counts}
          rates={[null, ...s.rates]}
          logScale={s.log === 'log'}
          ariaLabel={`Survivors per stage (${s.log === 'log' ? 'log' : 'linear'} scale): ${counts.map((c) => fmtCount(c)).join(', ')}.`}
        />
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[22rem] border-collapse text-sm">
          <caption className="sr-only">Leverage of a {s.deltaPts}-point improvement at each stage</caption>
          <thead>
            <tr className="border-b border-line-strong text-left text-ink-muted">
              <th className="py-2 pr-3 font-normal">Stage</th>
              <th className="py-2 pr-3 text-right font-normal">Rate</th>
              <th className="py-2 pr-3 text-right font-normal">Output gain from +{s.deltaPts} pts</th>
              <th className="py-2 text-right font-normal">Extra finals</th>
            </tr>
          </thead>
          <tbody>
            {s.rates.map((r, i) => (
              <tr key={i} className="border-b border-line text-ink">
                <td className="py-2 pr-3">{labels[i]}</td>
                <td className="py-2 pr-3 text-right tabular-nums">{fmtPct(r)}</td>
                <td className="py-2 pr-3 text-right tabular-nums">{gains[i] === null ? '—' : `+${fmtPct(gains[i] as number)}`}</td>
                <td className="py-2 text-right tabular-nums">{extra[i] === null ? '—' : fmtCount(extra[i] as number)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Figure>
  )
}

/* =========================================================== Figure 5 / I3: acquisition cost */

const I3_DEFAULTS = { c: 5, conv: 0.02, m: 100, F: 2000, resp: 0.001, mSale: 20, cRead: 0, N: 250000 }

function AcquisitionCostCalculator() {
  const [s, setS] = useState(I3_DEFAULTS)
  const set = (k: keyof typeof I3_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const cacV = cac(s.c, s.conv)
  const payback = firstPurchasePayback(cacV, s.m)
  const share = cacV > 0 ? s.m / cacV : Infinity
  const nStar = breakevenReach(s.resp, s.mSale, s.F, s.cRead)
  const profit = campaignProfit(s.N, s.resp, s.mSale, s.F, s.cRead)
  const xMax = Math.max(nStar !== null ? 2 * nStar : 0, s.N, 10000)
  return (
    <Figure
      idPrefix="wpb-cac"
      number={NUM['acquisition-cost-calculator']}
      kind="Interactive"
      title="What a customer costs, and Ruxton’s “law of average” as a break-even reach"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Equation 3 (identity): CAC = c / R. Equation 4 (model, expected value): Π(N) = NRm − F − Nc, N* = F/(Rm − c). Expected
          values only — a small campaign’s actual result can miss the expectation badly in either direction.
        </>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I3_DEFAULTS)} />
      </Toolbar>
      <h4 className="label-mono mb-3 text-ink-muted">A · Cost to acquire one customer</h4>
      <ControlGrid max={3}>
        <SliderField label="Cost per contact (c)" value={s.c} min={0} max={500} step={1} onChange={set('c')} format={fmtUsdField} unit="$" />
        <SliderField label="Conversion (R)" value={s.conv} min={0.001} max={1} step={0.001} onChange={set('conv')} format={(v) => fmtPct(v)} inputScale={100} unit="%" hint="Minimum 0.1%: at 0% there are no customers and CAC does not exist." />
        <SliderField label="Margin per purchase (m)" value={s.m} min={1} max={1000} step={1} onChange={set('m')} format={fmtUsdField} unit="$" />
      </ControlGrid>
      <StatGrid cols={3} className="mt-5">
        <Stat label="CAC" value={fmtMoneyCard(cacV)} emphasis />
        <Stat label="Purchases to repay CAC" value={payback.toFixed(2)} />
        <Stat label="CAC repaid by the first sale" value={share > 1 ? '>100%' : fmtPct(share, 0)} sub={share > 1 ? `The first sale alone covers CAC (${fmtPct(share, 0)}).` : undefined} />
      </StatGrid>
      <h4 className="label-mono mb-3 mt-8 text-ink-muted">B · Does a mass advertisement pay? (break-even reach)</h4>
      <ControlGrid max={3}>
        <SliderField label="Fixed cost of the campaign (F)" value={s.F} min={0} max={100000} step={100} onChange={set('F')} format={fmtUsdField} unit="$" />
        <SliderField label="Response rate" value={s.resp} min={0} max={0.2} step={0.0005} onChange={set('resp')} format={(v) => fmtPct(v, 2)} inputScale={100} unit="%" />
        <SliderField label="Margin per sale" value={s.mSale} min={0} max={1000} step={1} onChange={set('mSale')} format={fmtUsdField} unit="$" />
        <SliderField label="Cost per reader" value={s.cRead} min={0} max={0.5} step={0.001} onChange={set('cRead')} format={(v) => `$${v.toFixed(3)}`} unit="$" />
        <SliderField label="Reach (N)" value={s.N} min={0} max={1000000} step={1000} onChange={set('N')} format={fmtInt} unit="people" />
      </ControlGrid>
      <StatGrid cols={2} className="mt-5">
        <Stat label="Break-even reach N*" value={nStar === null ? 'Never' : fmtInt(nStar)} sub={nStar === null ? 'Each contact loses money or breaks even (Rm ≤ c): no reach repays the fixed cost.' : 'people reached'} />
        <Stat label="Expected profit at N" value={fmtSignedCard(profit)} emphasis={profit > 0} />
      </StatGrid>
      <ChartFrame
        label={`Expected campaign profit against reach from 0 to ${fmtInt(xMax)}. Break-even ${nStar === null ? 'never' : `at ${fmtInt(nStar)}`}; at the current reach ${fmtInt(s.N)} profit is ${fmtSigned(profit)}.`}
        height={(w) => (w < 480 ? 210 : 240)}
      >
        {(w, h) => {
          const m = { l: 58, r: 14, t: 14, b: 34 }
          const p0 = campaignProfit(0, s.resp, s.mSale, s.F, s.cRead)
          const p1 = campaignProfit(xMax, s.resp, s.mSale, s.F, s.cRead)
          const lo = Math.min(0, p0, p1)
          const hi = Math.max(0, p0, p1)
          const span = hi - lo || 1
          const x = linear(0, xMax, m.l, w - m.r)
          const y = linear(lo - span * 0.05, hi + span * 0.05, h - m.b, m.t)
          return (
            <>
              {niceTicks(lo, hi, 4).map((t) => (
                <g key={`y${t}`}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtUsdShort(t)}
                  </text>
                </g>
              ))}
              {niceTicks(0, xMax, w < 480 ? 2 : 4).map((t) => (
                <text key={`x${t}`} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t >= 1e6 ? `${t / 1e6}M` : t >= 1000 ? `${t / 1000}k` : t}
                </text>
              ))}
              <line x1={x(0)} y1={y(p0)} x2={x(xMax)} y2={y(p1)} className="stroke-accent" strokeWidth={2.5} />
              {nStar !== null && nStar <= xMax ? <circle cx={x(nStar)} cy={y(0)} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} /> : null}
              <line x1={x(s.N)} x2={x(s.N)} y1={m.t} y2={h - m.b} className="stroke-ink" strokeDasharray="4 3" strokeWidth={1.5} />
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                reach N
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Expected profit Π(N)' },
          { swatch: boxSwatch('bg-accent'), label: 'Break-even reach N*' },
          { swatch: lineSwatch('stroke-ink', '4 3'), label: 'Current reach' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 6 / I4: customer value */

const I4_DEFAULTS = { m: 100, r: 0.7, d: 0.08, cac: 250 }

function CustomerValueExplorer() {
  const [s, setS] = useState(I4_DEFAULTS)
  const set = (k: keyof typeof I4_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const L = ltv(s.m, s.r, s.d)
  const net = L - s.cac
  const rho = s.r / (1 + s.d)
  const T = 20
  const bars = Array.from({ length: T }, (_, t) => s.m * rho ** t)
  const cum = bars.reduce<number[]>((acc, v) => [...acc, (acc[acc.length - 1] ?? 0) + v], [])
  return (
    <Figure
      idPrefix="wpb-ltv"
      number={NUM['customer-value-explorer']}
      kind="Interactive"
      title="What a customer is worth: most of the value arrives after the first sale"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Equation 5: LTV = m(1+d)/(1+d−r), first purchase at period 0, constant memoryless retention r, no referrals. r, d and m
          must refer to the same period. The excluded case r = 100%, d = 0 (infinite value) is outside the slider range.
        </>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I4_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={2}>
        <SliderField label="Margin per period (m)" value={s.m} min={0} max={1000} step={1} onChange={set('m')} format={fmtUsdField} unit="$" />
        <SliderField label="Retention per period (r)" value={s.r} min={0} max={0.99} step={0.01} onChange={set('r')} format={fmtPct} inputScale={100} unit="%" />
        <SliderField label="Discount rate per period (d)" value={s.d} min={0} max={0.3} step={0.005} onChange={set('d')} format={fmtPct} inputScale={100} unit="%" />
        <SliderField label="Acquisition cost to compare (CAC)" value={s.cac} min={0} max={2000} step={10} onChange={set('cac')} format={fmtUsdField} unit="$" />
      </ControlGrid>
      <StatGrid cols={4} className="mt-6">
        <Stat label="Customer value (LTV)" value={fmtMoneyCard(L)} emphasis />
        <Stat label="Expected purchases" value={expectedPurchases(s.r).toFixed(2)} sub="1/(1−r), undiscounted, incl. the first" />
        <Stat label="Value after the first sale" value={fmtPct(repeatShare(s.r, s.d))} sub="r/(1+d)" />
        <Stat label="LTV − CAC" value={fmtSignedCard(net)} sub={net > 0.005 ? 'Worth acquiring' : net < -0.005 ? 'Loses money per customer' : 'Breaks even'} />
      </StatGrid>
      <ChartFrame
        label={`Discounted expected margin per period for 20 periods, with cumulative value approaching LTV ${fmtMoney(L)} and a CAC line at ${fmtMoney(s.cac)}.`}
        height={(w) => (w < 480 ? 220 : 260)}
      >
        {(w, h) => {
          const m = { l: 58, r: 14, t: 14, b: 34 }
          const hi = Math.max(L, s.cac, s.m, 1) * 1.08
          const x = linear(0, T, m.l, w - m.r)
          const y = linear(0, hi, h - m.b, m.t)
          const bw = Math.max(2, (w - m.l - m.r) / T - 3)
          return (
            <>
              {niceTicks(0, hi, 4).map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtUsdShort(t)}
                  </text>
                </g>
              ))}
              {bars.map((v, t) => (
                <rect key={t} x={x(t) + 1.5} y={y(v)} width={bw} height={Math.max(0, y(0) - y(v))} className={t === 0 ? 'fill-accent' : 'fill-accent/35'} />
              ))}
              <polyline points={cum.map((v, t) => `${x(t + 1)},${y(v)}`).join(' ')} fill="none" className="stroke-ink" strokeWidth={2} />
              <line x1={m.l} x2={w - m.r} y1={y(s.cac)} y2={y(s.cac)} className="stroke-ink-muted" strokeDasharray="5 4" strokeWidth={1.5} />
              {[0, 5, 10, 15, 20].map((t) => (
                <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t}
                </text>
              ))}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                period
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: boxSwatch('bg-accent'), label: 'First purchase' },
          { swatch: boxSwatch('bg-accent/60'), label: 'Later periods (discounted, ×rᵗ)' },
          { swatch: lineSwatch('stroke-ink'), label: 'Cumulative value' },
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: 'CAC' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 7 / I5: honest vs pressure */

const I5_DEFAULTS = { c_h: 0.2, k_h: 0.02, r_h: 0.7, c_p: 0.3, k_p: 0.2, r_p: 0.3, m: 100, d: 0.08, transient: 'off' }

const REGIME_WORD: Record<Regime, string> = { HONEST: 'Honest', PRESSURE: 'Pressure', TIE: 'Tie' }
const REGIME_TEXT: Record<Regime, string> = {
  HONEST: 'Honest selling is worth more',
  PRESSURE: 'Pressure selling is worth more',
  TIE: 'Exactly equal (tie)',
}

const THRESHOLD_TEXT: Record<HonestThresholdStatus, (v: number | null) => string> = {
  INTERIOR: (v) => `Honest selling is strictly better if its retention exceeds ${fmtPct(v as number)}; equal at exactly that value`,
  ALWAYS_HONEST: () => 'Honest selling wins even with zero retention',
  NEVER_HONEST: () => 'No attainable retention rate can make honest selling pay here',
  DEGENERATE_ZERO_MARGIN: () => 'Undefined: with zero margin both styles are worth $0 (a tie at every retention)',
  DEGENERATE_NO_KEPT_SALES: () => 'Undefined: neither style keeps any sale (a tie at every retention)',
  PRESSURE_KEEPS_NO_SALES: () => 'Undefined: pressure keeps no sales, so honest selling wins at every retention',
  HONEST_KEEPS_NO_SALES: () => 'Undefined: honest selling keeps no sales, so pressure wins at every retention',
}

function StyleColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-w-0 border-t border-line-strong pt-3">
      <p className="label-mono mb-4 text-ink-muted">{title}</p>
      <ControlGrid max={1}>{children}</ControlGrid>
    </div>
  )
}

/** Shared controls on the same two-column container grid as the style columns, so fields align. */
function SharedRow({ children }: { children: ReactNode }) {
  return (
    <div className="@container mt-6">
      <div className="grid grid-cols-1 gap-4 border-t border-line-strong pt-3 @min-[36rem]:grid-cols-2">{children}</div>
    </div>
  )
}

function HonestVsPressureComparator() {
  const [s, setS] = useState(I5_DEFAULTS)
  const set = (k: keyof typeof I5_DEFAULTS) => (v: number | string) => setS((o) => ({ ...o, [k]: v }))
  const transient = s.transient === 'on'
  const rh = transient ? 0 : s.r_h
  const rp = transient ? 0 : s.r_p
  const cmp = compareStyles(s.c_h, s.k_h, rh, s.c_p, s.k_p, rp, s.m, s.d)
  const A = pressureAdvantage(s.c_h, s.k_h, s.c_p, s.k_p)
  // R2 (review finding M3): full classification; degenerate states (unreachable with these slider ranges: c ≥ 1%,
  // k ≤ 95%, m ≥ $1) are still worded explicitly so retention is never presented as deciding a degenerate case.
  const thr = honestThreshold(s.c_h, s.k_h, s.c_p, s.k_p, rp, s.m, s.d)
  const thrText = THRESHOLD_TEXT[thr.status](thr.value)
  const canSnap = !transient && thr.status === 'INTERIOR' && thr.value !== null && thr.value >= 0 && thr.value <= 0.99
  const regimeClass = cmp.regime === 'HONEST' ? 'text-accent' : cmp.regime === 'PRESSURE' ? 'text-ink' : 'text-ink-muted'
  return (
    <Figure
      idPrefix="wpb-styles"
      number={NUM['honest-vs-pressure-comparator']}
      kind="Interactive"
      title="Honest or high-pressure? Value per prospect and the break-even honest retention"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Equation 6: W = c(1−k)·m(1+d)/(1+d−r); A = cₚ(1−kₚ)/(cₕ(1−kₕ)); honest strictly better iff rₕ &gt; rₕ* = 1 + d − (1+d−rₚ)/A,
          tie at equality. Two pure styles with fixed parameters; the inputs are the article’s illustrative example, not
          measurements of any industry.
        </>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <Toggle
          label="Trade type"
          value={s.transient}
          onChange={set('transient')}
          options={[
            { value: 'off', label: 'Repeat trade' },
            { value: 'on', label: 'Transient trade (no repeat purchases)' },
          ]}
        />
        {canSnap ? (
          <button
            type="button"
            onClick={() => thr.value !== null && setS((o) => ({ ...o, r_h: thr.value as number }))}
            className="label-mono rounded-sm border border-accent/60 px-3 py-1.5 text-accent transition-colors hover:bg-accent-soft"
          >
            Set honest retention to break-even
          </button>
        ) : null}
        <ResetButton onClick={() => setS(I5_DEFAULTS)} />
      </Toolbar>
      <div className="@container">
        <div className="grid grid-cols-1 gap-4 @min-[36rem]:grid-cols-2">
          <StyleColumn title="Honest">
            <SliderField label="Conversion (cₕ)" value={s.c_h} min={0.01} max={1} step={0.01} onChange={set('c_h')} format={fmtPct} inputScale={100} unit="%" />
            <SliderField label="Cancellation (kₕ)" value={s.k_h} min={0} max={0.95} step={0.01} onChange={set('k_h')} format={fmtPct} inputScale={100} unit="%" />
            {transient ? (
              <p className="text-sm text-ink-muted">Retention fixed at 0% (transient trade).</p>
            ) : (
              <SliderField label="Retention per year (rₕ)" value={s.r_h} min={0} max={0.99} step={0.01} onChange={set('r_h')} format={(v) => fmtPct(v, 2)} inputScale={100} unit="%" />
            )}
          </StyleColumn>
          <StyleColumn title="Pressure">
            <SliderField label="Conversion (cₚ)" value={s.c_p} min={0.01} max={1} step={0.01} onChange={set('c_p')} format={fmtPct} inputScale={100} unit="%" />
            <SliderField label="Cancellation (kₚ)" value={s.k_p} min={0} max={0.95} step={0.01} onChange={set('k_p')} format={fmtPct} inputScale={100} unit="%" />
            {transient ? (
              <p className="text-sm text-ink-muted">Retention fixed at 0% (transient trade).</p>
            ) : (
              <SliderField label="Retention per year (rₚ)" value={s.r_p} min={0} max={0.99} step={0.01} onChange={set('r_p')} format={fmtPct} inputScale={100} unit="%" />
            )}
          </StyleColumn>
        </div>
      </div>
      <SharedRow>
        <ControlGrid max={1}>
          <SliderField label="Margin per year (m)" value={s.m} min={1} max={1000} step={1} onChange={set('m')} format={fmtUsdField} unit="$" />
        </ControlGrid>
        <ControlGrid max={1}>
          <SliderField label="Discount rate per year (d)" value={s.d} min={0} max={0.3} step={0.005} onChange={set('d')} format={fmtPct} inputScale={100} unit="%" />
        </ControlGrid>
      </SharedRow>
      <StatGrid cols={4} className="mt-6">
        <Stat label="Honest, per prospect (Wₕ)" value={fmtMoneyCard(cmp.W_H)} />
        <Stat label="Pressure, per prospect (Wₚ)" value={fmtMoneyCard(cmp.W_P)} />
        <Stat label="Pressure advantage A" value={A === null ? '—' : `${A.toFixed(2)}×`} sub="kept first sales, pressure ÷ honest" />
        <Stat label="Regime" value={<span className={regimeClass} data-testid="i5-regime" data-regime={cmp.regime}>{REGIME_WORD[cmp.regime]}</span>} sub={REGIME_TEXT[cmp.regime]} emphasis={cmp.regime === 'HONEST'} />
      </StatGrid>
      <p className="mt-4 rounded-sm border border-line-strong bg-paper px-4 py-3 text-sm text-ink" aria-live="polite">
        <span className="label-mono mr-2 text-ink-muted">Break-even rₕ*</span>
        <span data-testid="i5-threshold">
          {thr.value === null ? '—' : fmtPct(thr.value)} · {thrText}
        </span>
        {transient ? <span className="block text-ink-muted">Transient trade: only kept first sales count, so the comparison reduces to A &gt; 1 (Brisco’s exception).</span> : null}
      </p>
      <ChartFrame
        label={`Value per prospect as honest retention varies from 0 to 99%: honest line against a flat pressure line at ${fmtMoney(cmp.W_P)}.`}
        height={(w) => (w < 480 ? 220 : 250)}
      >
        {(w, h) => {
          const m = { l: 58, r: 14, t: 14, b: 34 }
          const xs = Array.from({ length: 100 }, (_, i) => i / 100)
          const wh = xs.map((r) => valuePerProspect(s.c_h, s.k_h, s.m, r, s.d))
          const hi = Math.max(cmp.W_P, ...wh, 1) * 1.08
          const x = linear(0, 0.99, m.l, w - m.r)
          const y = linear(0, hi, h - m.b, m.t)
          return (
            <>
              {niceTicks(0, hi, 4).map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtUsdShort(t)}
                  </text>
                </g>
              ))}
              {[0, 0.25, 0.5, 0.75].map((t) => (
                <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t * 100}%
                </text>
              ))}
              <polyline points={xs.map((r, i) => `${x(r)},${y(wh[i])}`).join(' ')} fill="none" className="stroke-accent" strokeWidth={2.5} />
              <line x1={m.l} x2={w - m.r} y1={y(cmp.W_P)} y2={y(cmp.W_P)} className="stroke-ink" strokeDasharray="6 4" strokeWidth={2} />
              {thr.status === 'INTERIOR' && thr.value !== null && thr.value <= 0.99 ? (
                <line x1={x(thr.value)} x2={x(thr.value)} y1={m.t} y2={h - m.b} className="stroke-ink-muted" strokeDasharray="3 3" strokeWidth={1.5} />
              ) : null}
              <circle cx={x(rh)} cy={y(cmp.W_H)} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} />
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                honest retention rₕ
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Honest Wₕ as rₕ varies (dot = current)' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Pressure Wₚ' },
          { swatch: lineSwatch('stroke-ink-muted', '3 3'), label: 'Break-even rₕ*' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 8: regime map (static) */

function SellingRegimeMap() {
  const rp = 0.3
  const d = 0.08
  const aLo = 0.5
  const aHi = 15
  const aAlways = (1 + d - rp) / (1 + d)
  const aNever = (1 + d - rp) / d
  const exA = pressureAdvantage(0.2, 0.02, 0.3, 0.2) as number
  const grid = Array.from({ length: 121 }, (_, i) => aLo * (aHi / aLo) ** (i / 120))
  const curve = grid.map((a) => [a, breakevenHonestRetention(a, rp, d).value] as const)
  const curve0 = grid.map((a) => [a, breakevenHonestRetention(a, rp, 0).value] as const)
  return (
    <Figure
      idPrefix="wpb-regimes"
      number={NUM['selling-regime-map']}
      title="Where honesty pays: the break-even honest retention as pressure’s first-sale advantage grows"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Curve: rₕ* = 1 + d − (1+d−rₚ)/A with rₚ = 30% and d = 8% (solid) and d = 0 (dashed). Above the curve honest selling is
          worth more; below it pressure is. With d = 0 the curve never reaches 100%. Brisco’s transient case (both retentions 0)
          is not a point on this map: there the comparison reduces to A &gt; 1.
        </>
      }
    >
      <KindBadge>Model · illustrative parameters</KindBadge>
      <ChartFrame
        label={`Region map. Horizontal axis: pressure advantage A from 0.5 to 15 on a log scale. Vertical axis: honest retention from 0 to 100%. Honest wins above the break-even curve. Below A = ${aAlways.toFixed(2)} honest always wins; above A = ${aNever.toFixed(2)} no retention suffices. Worked example at A = ${exA.toFixed(2)}, retention 70%.`}
        height={(w) => (w < 480 ? 280 : 320)}
      >
        {(w, h) => {
          const m = { l: 48, r: 14, t: 14, b: 38 }
          const x = (a: number) => m.l + (Math.log(a / aLo) / Math.log(aHi / aLo)) * (w - m.l - m.r)
          const y = linear(0, 1, h - m.b, m.t)
          const clampY = (v: number) => y(Math.min(1, Math.max(0, v)))
          const pts = curve.map(([a, v]) => `${x(a)},${clampY(v)}`).join(' ')
          const above = `${m.l},${y(1)} ${pts} ${w - m.r},${y(1)}`
          const below = `${m.l},${y(0)} ${pts} ${w - m.r},${y(0)}`
          const narrow = w < 480
          return (
            <>
              <polygon points={below} className="fill-ink/15" />
              <polygon points={above} className="fill-accent/20" />
              {[0, 0.25, 0.5, 0.75, 1].map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {t * 100}%
                  </text>
                </g>
              ))}
              {[0.5, 1, 2, 5, 10, 15].map((t) => (
                <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t}×
                </text>
              ))}
              <polyline points={pts} fill="none" className="stroke-accent" strokeWidth={2.5} />
              <polyline points={curve0.map(([a, v]) => `${x(a)},${clampY(v)}`).join(' ')} fill="none" className="stroke-ink-muted" strokeDasharray="6 4" strokeWidth={1.8} />
              {[aAlways, aNever].map((a) => (
                <line key={a} x1={x(a)} x2={x(a)} y1={m.t} y2={h - m.b} className="stroke-ink-muted" strokeDasharray="2 3" strokeWidth={1.2} />
              ))}
              <circle cx={x(exA)} cy={y(0.7)} r={5.5} className="fill-accent stroke-paper" strokeWidth={1.5} />
              {narrow ? (
                <text x={x(exA)} y={y(0.7) - 11} textAnchor="middle" className={NOTE}>
                  example
                </text>
              ) : (
                <text x={x(exA) + 9} y={y(0.7) - 8} className={NOTE}>
                  worked example
                </text>
              )}
              <text x={x(1) + 6} y={y(0.92)} className={NOTE}>
                honest wins
              </text>
              <text x={x(5)} y={y(0.1)} textAnchor="middle" className={NOTE}>
                pressure wins
              </text>
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                pressure advantage A (log)
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'rₕ* with d = 8%' },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'rₕ* with d = 0' },
          { swatch: boxSwatch('bg-accent/20'), label: 'Honest wins' },
          { swatch: boxSwatch('bg-ink/15'), label: 'Pressure wins' },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: `A = ${aAlways.toFixed(2)}: honest wins left of it at any retention · A = ${aNever.toFixed(2)}: no retention suffices right of it` },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 9 / I6: sales-report trap */

const I6_DEFAULTS = { c_h: 0.2, k_h: 0.02, r_h: 0.95, c_p: 0.3, k_p: 0.2, r_p: 0.8, m: 10, d: 0.0064, N: 1000, horizon: 24, report: '3' }

function SalesReportTrapSimulator() {
  const [s, setS] = useState(I6_DEFAULTS)
  const set = (k: keyof typeof I6_DEFAULTS) => (v: number | string) => setS((o) => ({ ...o, [k]: v }))
  const H = Math.round(s.horizon)
  const months = Array.from({ length: H }, (_, i) => i + 1)
  const hon = months.map((T) => cohortCumulative(s.N, s.c_h, s.k_h, s.m, s.r_h, s.d, T))
  const pre = months.map((T) => cohortCumulative(s.N, s.c_p, s.k_p, s.m, s.r_p, s.d, T))
  const tStar = crossoverPeriod(s.c_h, s.k_h, s.r_h, s.c_p, s.k_p, s.r_p, s.m, s.d, H)
  const period = Number(s.report)
  const firstReport = Math.min(period, H)
  const hFirst = hon[firstReport - 1]
  const pFirst = pre[firstReport - 1]
  const leaderFirst = Math.abs(hFirst - pFirst) <= 1e-9 * Math.max(Math.abs(hFirst), Math.abs(pFirst), 1e-12) ? 'Tie' : hFirst > pFirst ? 'Honest' : 'Pressure'
  const crossText = tStar === null ? `Honest never catches up within ${H} months` : tStar === 1 ? 'Honest leads from month 1' : `Month ${tStar}`
  const periodName = period === 1 ? 'month' : period === 3 ? 'quarter' : 'year'
  return (
    <Figure
      idPrefix="wpb-trap"
      number={NUM['sales-report-trap-simulator']}
      kind="Interactive"
      title="The sales-report trap: pressure leads early, honesty overtakes later"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Equation 7: Π(T) = N·c(1−k)·m·(1−ρᵀ)/(1−ρ), ρ = r/(1+d), all per month. The crossover is the first month in which
          honest cumulative margin catches up; the curves cross at most once. Illustrative monthly inputs (d = 0.64% a month ≈ 8% a year).
        </>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <Toggle
          label="Report period"
          value={s.report}
          onChange={set('report')}
          options={[
            { value: '1', label: 'Monthly' },
            { value: '3', label: 'Quarterly' },
            { value: '12', label: 'Annual' },
          ]}
        />
        <ResetButton onClick={() => setS(I6_DEFAULTS)} />
      </Toolbar>
      <div className="@container">
        <div className="grid grid-cols-1 gap-4 @min-[36rem]:grid-cols-2">
          <StyleColumn title="Honest (per month)">
            <SliderField label="Conversion (cₕ)" value={s.c_h} min={0.01} max={1} step={0.01} onChange={set('c_h')} format={fmtPct} inputScale={100} unit="%" />
            <SliderField label="Cancellation (kₕ)" value={s.k_h} min={0} max={0.95} step={0.01} onChange={set('k_h')} format={fmtPct} inputScale={100} unit="%" />
            <SliderField label="Monthly retention (rₕ)" value={s.r_h} min={0} max={0.99} step={0.01} onChange={set('r_h')} format={fmtPct} inputScale={100} unit="%" />
          </StyleColumn>
          <StyleColumn title="Pressure (per month)">
            <SliderField label="Conversion (cₚ)" value={s.c_p} min={0.01} max={1} step={0.01} onChange={set('c_p')} format={fmtPct} inputScale={100} unit="%" />
            <SliderField label="Cancellation (kₚ)" value={s.k_p} min={0} max={0.95} step={0.01} onChange={set('k_p')} format={fmtPct} inputScale={100} unit="%" />
            <SliderField label="Monthly retention (rₚ)" value={s.r_p} min={0} max={0.99} step={0.01} onChange={set('r_p')} format={fmtPct} inputScale={100} unit="%" />
          </StyleColumn>
        </div>
      </div>
      <SharedRow>
        <ControlGrid max={1}>
          <SliderField label="Margin per month (m)" value={s.m} min={1} max={1000} step={1} onChange={set('m')} format={fmtUsdField} unit="$" />
          <SliderField label="Prospects approached (N)" value={s.N} min={100} max={100000} step={100} onChange={set('N')} format={fmtInt} unit="people" />
        </ControlGrid>
        <ControlGrid max={1}>
          <SliderField label="Monthly discount rate (d)" value={s.d} min={0} max={0.03} step={0.0001} onChange={set('d')} format={(v) => fmtPct(v, 2)} inputScale={100} unit="%" />
          <SliderField label="Horizon" value={s.horizon} min={6} max={36} step={1} onChange={set('horizon')} format={(v) => `${v} months`} unit="months" />
        </ControlGrid>
      </SharedRow>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Crossover" value={<span data-testid="i6-crossover">{crossText}</span>} emphasis={tStar !== null} />
        <Stat label={`Cumulative at month ${H}`} value={`${Math.max(hon[H - 1], pre[H - 1]) >= 1e6 ? fmtUsdShort(hon[H - 1]) : fmtMoney0(hon[H - 1])} vs ${Math.max(hon[H - 1], pre[H - 1]) >= 1e6 ? fmtUsdShort(pre[H - 1]) : fmtMoney0(pre[H - 1])}`} sub="honest vs pressure" />
        <Stat
          label={`Leader at the first ${periodName}ly report`}
          value={leaderFirst}
          sub={`Month ${firstReport}: ${fmtMoney0(hFirst)} vs ${fmtMoney0(pFirst)}${period > H ? ' (horizon is shorter than one report period)' : ''}`}
        />
      </StatGrid>
      <ChartFrame
        label={`Cumulative discounted margin over ${H} months for ${fmtInt(s.N)} prospects. Crossover: ${crossText}. First ${periodName}ly report leader: ${leaderFirst}.`}
        height={(w) => (w < 480 ? 230 : 270)}
      >
        {(w, h) => {
          const m = { l: 58, r: 14, t: 14, b: 34 }
          const hi = Math.max(1, ...hon, ...pre) * 1.08
          const x = linear(0, H, m.l, w - m.r)
          const y = linear(0, hi, h - m.b, m.t)
          const line = (arr: number[]) => [`${x(0)},${y(0)}`, ...arr.map((v, i) => `${x(i + 1)},${y(v)}`)].join(' ')
          const xt = niceTicks(0, H, w < 480 ? 3 : 6).filter((t) => Number.isInteger(t))
          return (
            <>
              <rect x={x(0)} y={m.t} width={Math.max(0, x(firstReport) - x(0))} height={h - m.b - m.t} className="fill-accent/20" />
              {period < H
                ? Array.from({ length: Math.floor(H / period) }, (_, i) => (i + 1) * period).map((t) => (
                    <line key={t} x1={x(t)} x2={x(t)} y1={m.t} y2={h - m.b} className="stroke-line-strong" strokeWidth={1} />
                  ))
                : null}
              {niceTicks(0, hi, 4).map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtUsdShort(t)}
                  </text>
                </g>
              ))}
              {xt.map((t) => (
                <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t}
                </text>
              ))}
              <polyline points={line(hon)} fill="none" className="stroke-accent" strokeWidth={2.5} />
              <polyline points={line(pre)} fill="none" className="stroke-ink" strokeDasharray="6 4" strokeWidth={2} />
              {tStar !== null && tStar > 1 ? <circle cx={x(tStar)} cy={y(hon[tStar - 1])} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} /> : null}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                month
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Honest, cumulative' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Pressure, cumulative' },
          { swatch: boxSwatch('bg-accent/20'), label: `First ${periodName}ly report` },
          { swatch: boxSwatch('bg-accent'), label: 'Crossover' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== cover */

export function WhyPeopleBuyCover() {
  const W = 960
  const H = 400
  return (
    <figure className="mb-10">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="wpb-cover-desc" className="block h-auto w-full rounded-sm border border-line bg-paper">
        <desc id="wpb-cover-desc">
          Illustration: on the left a single long receipt labelled First sale; on the right a fan of shorter receipts receding into the
          distance labelled Every sale after; a thin line runs from the first receipt to the stack and loops back.
        </desc>
        {/* first sale: one long receipt */}
        <g transform="translate(150 40)">
          <path d="M0 0 H150 V300 l-12.5 10 l-12.5 -10 l-12.5 10 l-12.5 -10 l-12.5 10 l-12.5 -10 l-12.5 10 l-12.5 -10 l-12.5 10 l-12.5 -10 l-12.5 10 l-12.5 -10 Z" className="fill-paper stroke-ink" strokeWidth={2} />
          {[40, 70, 100, 130, 160, 190].map((y, i) => (
            <line key={y} x1={20} x2={i % 2 ? 100 : 130} y1={y} y2={y} className="stroke-line-strong" strokeWidth={4} strokeLinecap="round" />
          ))}
          <line x1={20} x2={130} y1={240} y2={240} className="stroke-accent" strokeWidth={5} strokeLinecap="round" />
        </g>
        <text x={225} y={380} textAnchor="middle" className="fill-ink font-mono" fontSize={18}>
          First sale
        </text>
        {/* every sale after: receding stack */}
        {Array.from({ length: 7 }, (_, i) => {
          const s = 1 - i * 0.11
          const x = 560 + i * 48
          const y = 70 + i * 16
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - i * 0.1}>
              <path d="M0 0 H90 V150 l-11.25 8 l-11.25 -8 l-11.25 8 l-11.25 -8 l-11.25 8 l-11.25 -8 l-11.25 8 l-11.25 -8 Z" className="fill-paper stroke-ink" strokeWidth={2} />
              {[30, 55, 80].map((yy) => (
                <line key={yy} x1={14} x2={70} y1={yy} y2={yy} className="stroke-line-strong" strokeWidth={4} strokeLinecap="round" />
              ))}
              <line x1={14} x2={76} y1={115} y2={115} className="stroke-accent" strokeWidth={5} strokeLinecap="round" />
            </g>
          )
        })}
        <text x={720} y={380} textAnchor="middle" className="fill-ink font-mono" fontSize={18}>
          Every sale after
        </text>
        {/* return line */}
        <path d="M300 190 C 420 120, 470 120, 555 150 M555 150 C 470 260, 380 270, 300 230" fill="none" className="stroke-accent" strokeWidth={2.5} strokeDasharray="7 6" />
      </svg>
      <figcaption className="mt-2 text-sm text-ink-faint">
        Cover: the first sale buys the chance to make every sale after it.
      </figcaption>
    </figure>
  )
}

/* =========================================================== dispatch */

export function WhyPeopleBuyVisual({ id }: { id: string }) {
  switch (id) {
    case 'buying-formula-diagram':
      return <BuyingFormulaDiagram />
    case 'purchase-decision-calculator':
      return <PurchaseDecisionCalculator />
    case 'strong-recruiting-funnel':
      return <StrongRecruitingFunnel />
    case 'funnel-leverage-simulator':
      return <FunnelLeverageSimulator />
    case 'acquisition-cost-calculator':
      return <AcquisitionCostCalculator />
    case 'customer-value-explorer':
      return <CustomerValueExplorer />
    case 'honest-vs-pressure-comparator':
      return <HonestVsPressureComparator />
    case 'selling-regime-map':
      return <SellingRegimeMap />
    case 'sales-report-trap-simulator':
      return <SalesReportTrapSimulator />
    default:
      return null
  }
}
