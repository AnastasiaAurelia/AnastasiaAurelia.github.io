import { useId, useMemo, useState, type ReactNode } from 'react'
import {
  buildOrWork,
  contentLibrary,
  cufCac,
  informationGood,
  lockIn,
  passiveIncomePrice,
  royaltyGuaranteeVariants,
  royaltyStream,
  subscription,
  versioning,
  type BuildOrWorkResult,
  type RoyaltyState,
} from '@/lib/when-money-works-without-you-math'
import graphData from '@/content/articles/data/when-money-works-without-you-graph-data.json'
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
  lineSwatch,
  linear,
  niceTicks,
  useContainerWidth,
} from './chart-kit'
import { WORKS_WITHOUT_YOU_FIGURE_NUMBERS as NUM } from './when-money-works-without-you-visual-ids'

/**
 * Native figures and calculators for "When Money Works Without You: The Economics of Assets That Earn While You Sleep".
 * Every calculator number is computed live from src/lib/when-money-works-without-you-math.ts, which is checked case by
 * case against the private Python reference model (66-case parity fixture). Inputs are ILLUSTRATIVE unless the article
 * cites a source; nothing here is investment, legal or tax advice. Source data shown: Warrillow (2015) valuation
 * multiples (Figure 3) and Pressman (2020) US patent term (Figure 6).
 */

/* ----------------------------------------------------------------------------- formatting */

const nf0 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
const nf1 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const nf2 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** Currency-neutral money: thousands separators, 0 dp from 10,000 up, otherwise 2 dp; true minus sign. */
export function fmtMoney(v: number): string {
  if (!Number.isFinite(v)) return '—'
  const a = Math.abs(v)
  const s = a >= 10000 ? nf0.format(a) : nf2.format(a)
  return v < 0 && Number(s.replace(/,/g, '')) !== 0 ? `−${s}` : s
}
const fmtSignedMoney = (v: number) => (v > 0 && Number.isFinite(v) ? `+${fmtMoney(v)}` : fmtMoney(v))
const fmtCount = (v: number) => (Number.isFinite(v) ? nf0.format(Math.round(v)) : '—')
const fmt1 = (v: number) => (Number.isFinite(v) ? nf1.format(v) : '—')
const fmt2 = (v: number) => (Number.isFinite(v) ? nf2.format(v) : '—')
const fmtPct2 = (v: number) => fmtPct(v, 2)
const fmtMonths = (v: number) => `${fmt1(v)} months`
const fmtYears = (v: number) => `${nf0.format(v)} ${v === 1 ? 'year' : 'years'}`

/** Currency-neutral compact numbers for chart axes. */
function fmtShort(v: number): string {
  if (!Number.isFinite(v)) return '—'
  const a = Math.abs(v)
  const sign = v < 0 ? '−' : ''
  if (a >= 1e6) return `${sign}${(a / 1e6).toFixed(a >= 1e7 ? 1 : 2).replace(/\.?0+$/, '')}M`
  if (a >= 1e3) return `${sign}${(a / 1e3).toFixed(a >= 1e4 ? 0 : 1).replace(/\.0$/, '')}k`
  return `${sign}${a % 1 === 0 ? a : a.toFixed(1)}`
}

/** Inline badge stating what kind of numbers a figure shows. */
function KindBadge({ children }: { children: ReactNode }) {
  return <p className="label-mono mb-4 inline-block rounded-sm border border-line-strong px-2 py-1 text-ink-muted">{children}</p>
}
const ILLUSTRATIVE = 'Illustrative model'
const FOOTNOTE = 'Illustrative inputs; not investment, legal or tax advice.'

function Toolbar({ children }: { children: ReactNode }) {
  return <div className="mb-5 flex flex-wrap items-center gap-3">{children}</div>
}

/** One short line of method text under a calculator, always ending with the shared footnote. */
function Note({ children }: { children: ReactNode }) {
  return (
    <>
      {children} {FOOTNOTE}
    </>
  )
}

/** A named model state shown as words, with its explanation, as a result card. */
function StateStat({ label, state, word, explain, emphasis }: { label: string; state: string; word: string; explain: ReactNode; emphasis?: boolean }) {
  return <Stat label={label} value={<span data-state={state}>{word}</span>} sub={explain} emphasis={emphasis} />
}

/** Group heading inside a result area ("If it works"). */
function GroupHeading({ children }: { children: ReactNode }) {
  return <p className="label-mono mb-2 mt-6 text-ink-muted">{children}</p>
}

/** Unique, selector-safe id for SVG clip paths (several calculators can share a page). */
function useSvgId(prefix: string) {
  return `${prefix}-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
}

const pts = (points: [number, number][]) => points.map(([x, y]) => `${x},${y}`).join(' ')

/**
 * Logarithmic slider with a typed field (copies, 0 to max). chart-kit's SliderField is linear only and the main session
 * owns chart-kit, so this mirrors its markup and .calc-* classes. Slider position 0 is the value 0; positions
 * 1..STEPS map logarithmically to 1..max (3 significant figures); the typed field accepts any integer in [0, max].
 */
const LOG_STEPS = 600
function LogSliderField({
  label,
  value,
  max,
  onChange,
  format,
  unit,
  hint,
}: {
  label: string
  value: number
  max: number
  onChange: (v: number) => void
  format: (v: number) => string
  unit: string
  hint?: string
}) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const span = Math.log10(max)
  const pos = value <= 0 ? 0 : Math.min(LOG_STEPS, Math.max(1, Math.round(1 + (Math.log10(Math.max(1, value)) / span) * (LOG_STEPS - 1))))
  const fromPos = (p: number) => {
    if (p <= 0) return 0
    const raw = 10 ** (((p - 1) / (LOG_STEPS - 1)) * span)
    const mag = 10 ** Math.max(0, Math.floor(Math.log10(raw)) - 2)
    return Math.min(max, Math.max(1, Math.round(raw / mag) * mag))
  }
  const commit = (raw: string) => {
    const parsed = Number(raw.replace(/[,$\s]/g, ''))
    if (raw.trim() !== '' && Number.isFinite(parsed)) onChange(Math.min(max, Math.max(0, Math.round(parsed))))
    setDraft(null)
  }
  const shown = draft ?? (value >= 1000 ? value.toLocaleString('en-US') : String(value))
  const widest = max.toLocaleString('en-US').length
  return (
    <div className="slider-field @container grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-2">
      <label htmlFor={`${id}-range`} className="text-sm leading-snug text-ink [overflow-wrap:anywhere]">
        {label}
      </label>
      <div className="grid grid-cols-1 items-center gap-x-4 gap-y-2 @min-[17rem]:grid-cols-[minmax(0,1fr)_auto]">
        <input
          id={`${id}-range`}
          type="range"
          min={0}
          max={LOG_STEPS}
          step={1}
          value={pos}
          onChange={(e) => {
            const p = Number(e.target.value)
            if (p !== pos) onChange(fromPos(p))
          }}
          aria-valuetext={format(value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className="calc-range"
        />
        <span className="calc-field justify-self-start @min-[17rem]:justify-self-auto">
          <input
            type="text"
            inputMode="decimal"
            aria-label={`${label} (${unit})`}
            value={shown}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commit((e.target as HTMLInputElement).value)
              if (e.key === 'Escape') setDraft(null)
            }}
            style={{ minWidth: `${widest + 1}ch`, width: `${widest + 1}ch` }}
            className="calc-field-input"
          />
          <span className="calc-field-unit" aria-hidden="true">
            {unit}
          </span>
        </span>
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="text-xs leading-snug text-ink-faint">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

/* =========================================================== Figure 1: income-asset diagram (static) */

const TANK_EXAMPLES = ['Subscription', 'Information good', 'Licence', 'Content']

function IncomeAssetDiagram() {
  const [ref, width] = useContainerWidth()
  const wide = width >= 576
  const label =
    'An asset drawn as a tank. Inflows: build work and capital, up front, and a small continuing upkeep. Outflows: income, the tap labelled while you sleep, and decay through churn, obsolescence, expiry and inflation. Four examples sit on the tank: subscription, information good, licence and content.'
  return (
    <Figure
      idPrefix="wmw-asset"
      number={NUM['income-asset-diagram']}
      title="Passive income is the yield on a tank that is filled up front and always leaks"
      evidence={['CONCEPTUAL', 'SYNTHESIS']}
      note={<>Passive income is the yield on an asset: built up front, maintained, and always leaking. Conceptual drawing; no numbers are implied.</>}
    >
      <KindBadge>Conceptual diagram</KindBadge>
      <div ref={ref} className="w-full">
        {wide ? <TankWide width={width} label={label} /> : <TankNarrow width={width} label={label} />}
      </div>
    </Figure>
  )
}

function TankMarker({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" className="fill-ink-muted" />
      </marker>
    </defs>
  )
}

function TankWide({ width, label }: { width: number; label: string }) {
  const h = 330
  const tw = Math.min(250, width * 0.32)
  const tx = (width - tw) / 2
  const ty = 80
  const th = 170
  const water = ty + 46
  const left = 14
  const right = width - 14
  return (
    <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={label} className="block max-w-full">
      <TankMarker id="wmw-arrow" />
      {/* inflows */}
      <text x={left} y={34} className={KEY_LABEL}>
        Inflow
      </text>
      <text x={left} y={110} className={NOTE}>
        Build work + capital
      </text>
      <text x={left} y={127} className={TICK}>
        (up front, large)
      </text>
      <line x1={left + 150} y1={124} x2={tx - 4} y2={water + 20} className="stroke-accent" strokeWidth={3.5} markerEnd="url(#wmw-arrow)" />
      <text x={left} y={196} className={NOTE}>
        Upkeep
      </text>
      <text x={left} y={213} className={TICK}>
        (small, continuing)
      </text>
      <line x1={left + 150} y1={206} x2={tx - 4} y2={water + 70} className="stroke-ink-muted" strokeWidth={1.5} markerEnd="url(#wmw-arrow)" />
      {/* tank */}
      <rect x={tx} y={ty} width={tw} height={th} rx={4} className="fill-paper stroke-ink" strokeWidth={2} />
      <rect x={tx + 1} y={water} width={tw - 2} height={ty + th - water - 1} className="fill-accent-soft" />
      <line x1={tx + 1} x2={tx + tw - 1} y1={water} y2={water} className="stroke-accent" strokeWidth={2} />
      <text x={tx + tw / 2} y={ty + 24} textAnchor="middle" className={NOTE}>
        The asset
      </text>
      {TANK_EXAMPLES.map((e, i) => (
        <text key={e} x={tx + tw / 2} y={water + 28 + i * 24} textAnchor="middle" className="fill-ink text-[13px]">
          {e}
        </text>
      ))}
      {/* evaporation: decay */}
      {[0.25, 0.5, 0.75].map((f) => (
        <path
          key={f}
          d={`M ${tx + tw * f} ${ty - 4} q 8 -12 0 -24 q -8 -12 0 -24`}
          fill="none"
          className="stroke-ink-muted"
          strokeDasharray="3 4"
          strokeWidth={1.5}
        />
      ))}
      <text x={tx + tw / 2} y={16} textAnchor="middle" className={NOTE}>
        Decay: churn, obsolescence, expiry, inflation
      </text>
      {/* outflow: tap */}
      <text x={right} y={34} textAnchor="end" className={KEY_LABEL}>
        Outflow
      </text>
      <line x1={tx + tw + 4} y1={ty + th - 30} x2={right - 90} y2={ty + th - 30} className="stroke-accent" strokeWidth={3.5} markerEnd="url(#wmw-arrow)" />
      <circle cx={tx + tw} cy={ty + th - 30} r={6} className="fill-paper stroke-ink" strokeWidth={2} />
      <text x={right} y={ty + th - 36} textAnchor="end" className={NOTE}>
        Income
      </text>
      <text x={right} y={ty + th - 18} textAnchor="end" className={TICK}>
        “while you sleep”
      </text>
      <text x={left} y={h - 14} className={TICK}>
        The tap is the yield. How fast it can run depends on how large the tank is and how fast it leaks.
      </text>
    </svg>
  )
}

function TankNarrow({ width, label }: { width: number; label: string }) {
  const tw = Math.min(width - 40, 260)
  const tx = (width - tw) / 2
  const ty = 112
  const th = 210
  const water = ty + 84
  const cx = width / 2
  const h = ty + th + 108
  return (
    <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={label} className="block max-w-full">
      <TankMarker id="wmw-arrow-v" />
      <text x={cx} y={16} textAnchor="middle" className={NOTE}>
        Build work + capital (up front, large)
      </text>
      <text x={cx} y={38} textAnchor="middle" className={TICK}>
        Upkeep (small, continuing)
      </text>
      <line x1={cx - 24} y1={48} x2={cx - 24} y2={ty - 3} className="stroke-accent" strokeWidth={3.5} markerEnd="url(#wmw-arrow-v)" />
      <line x1={cx + 24} y1={48} x2={cx + 24} y2={ty - 3} className="stroke-ink-muted" strokeWidth={1.5} markerEnd="url(#wmw-arrow-v)" />
      {[0.1, 0.9].map((f) => (
        <path key={f} d={`M ${tx + tw * f} ${ty - 4} q 7 -9 0 -18 q -7 -9 0 -18`} fill="none" className="stroke-ink-muted" strokeDasharray="3 4" strokeWidth={1.5} />
      ))}
      <rect x={tx} y={ty} width={tw} height={th} rx={4} className="fill-paper stroke-ink" strokeWidth={2} />
      <rect x={tx + 1} y={water} width={tw - 2} height={ty + th - water - 1} className="fill-accent-soft" />
      <line x1={tx + 1} x2={tx + tw - 1} y1={water} y2={water} className="stroke-accent" strokeWidth={2} />
      <text x={cx} y={ty + 22} textAnchor="middle" className={NOTE}>
        The asset
      </text>
      <text x={cx} y={ty + 44} textAnchor="middle" className={TICK}>
        Leaks (decay): churn, obsolescence,
      </text>
      <text x={cx} y={ty + 60} textAnchor="middle" className={TICK}>
        expiry, inflation
      </text>
      {TANK_EXAMPLES.map((e, i) => (
        <text key={e} x={cx} y={water + 26 + i * 24} textAnchor="middle" className="fill-ink text-[13px]">
          {e}
        </text>
      ))}
      <line x1={cx} y1={ty + th + 2} x2={cx} y2={ty + th + 52} className="stroke-accent" strokeWidth={3.5} markerEnd="url(#wmw-arrow-v)" />
      <text x={cx} y={ty + th + 76} textAnchor="middle" className={NOTE}>
        Income
      </text>
      <text x={cx} y={ty + th + 94} textAnchor="middle" className={TICK}>
        “while you sleep”
      </text>
    </svg>
  )
}

const KEY_LABEL = 'fill-ink text-[14px] font-semibold'

/* =========================================================== Figure 2 / I1: price of a passive income */

const I1_DEFAULTS = { cash: 12000, r: 0.08, decay: 0, growth: 0, upkeep: 0 }

function PassiveIncomePriceCalculator() {
  const [s, setS] = useState(I1_DEFAULTS)
  const set = (k: keyof typeof I1_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const res = passiveIncomePrice(s.cash, s.r, s.decay, s.growth, s.upkeep)
  const curve = useMemo(() => {
    const out: { d: number; v: number | null }[] = []
    for (let i = 0; i <= 100; i++) {
      const d = i / 200
      out.push({ d, v: passiveIncomePrice(s.cash, s.r, d, s.growth, s.upkeep).value })
    }
    return out
  }, [s.cash, s.r, s.growth, s.upkeep])
  const valueText =
    res.state === 'UNDEFINED' ? 'Undefined' : fmtMoney(res.value as number)
  const stateView: Record<string, { word: string; explain: string }> = {
    OK: { word: 'Finite price', explain: 'The required return exceeds the net growth rate, so the series converges.' },
    UNDEFINED: { word: 'Undefined', explain: 'r ≤ net growth: no finite price. The income grows at least as fast as the discount rate.' },
    NO_NET_INCOME: { word: 'No net income', explain: 'Upkeep is at least the annual cash: there is no net income to capitalise.' },
  }
  const view = stateView[res.state]
  return (
    <Figure
      idPrefix="wmw-price"
      number={NUM['passive-income-price-calculator']}
      kind="Interactive"
      title="What does a passive income cost?"
      evidence={['FORMAL MODEL']}
      note={
        <Note>
          Equation 1: V = (C − upkeep) / (r − g<sub>net</sub>), with g<sub>net</sub> = (1 − δ)(1 + γ) − 1. Assumes a perpetual, certain, smooth cash
          flow and a constant required return r.
        </Note>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I1_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Annual cash C" value={s.cash} min={0} max={100000} step={500} onChange={set('cash')} format={fmtMoney} unit="/ year" />
        <SliderField label="Required return r" value={s.r} min={0.01} max={0.2} step={0.0025} onChange={set('r')} format={fmtPct2} inputScale={100} unit="%" />
        <SliderField label="Decay δ" value={s.decay} min={0} max={0.5} step={0.01} onChange={set('decay')} format={fmtPct} inputScale={100} unit="% / year" />
        <SliderField label="Growth γ" value={s.growth} min={-0.05} max={0.1} step={0.0025} onChange={set('growth')} format={fmtPct2} inputScale={100} unit="% / year" />
        <SliderField label="Upkeep" value={s.upkeep} min={0} max={50000} step={500} onChange={set('upkeep')} format={fmtMoney} unit="/ year" />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat
          label="Price to buy this income"
          value={<span data-testid="i1-value">{valueText}</span>}
          sub={res.state === 'UNDEFINED' ? 'No finite price exists.' : 'Capital needed today to buy the net income.'}
          emphasis={res.state === 'OK'}
        />
        <Stat label="Net cash per year" value={fmtMoney(res.net_cash)} sub="Annual cash minus upkeep." />
        <Stat label="Net growth rate" value={fmtPct2(res.g_net)} sub="(1 − δ)(1 + γ) − 1, per year." />
        <Stat label="Yield on price" value={res.yield_on_price === null ? '—' : fmtPct2(res.yield_on_price)} sub="Net cash ÷ price, which equals r minus the net growth rate." />
        <StateStat label="State" state={res.state} word={view.word} explain={view.explain} />
      </StatGrid>
      <ChartFrame
        label={`Price of the income against decay from 0% to 50% at the current return, growth and upkeep. At decay ${fmtPct(s.decay, 0)} the price is ${valueText}.`}
        height={(w) => (w < 480 ? 230 : 280)}
      >
        {(w, h) => {
          const m = { l: 54, r: 16, t: 14, b: 38 }
          const defined = curve.filter((c) => c.v !== null) as { d: number; v: number }[]
          const hi = Math.max(1, ...defined.map((c) => c.v), res.value ?? 0)
          const lo = Math.min(0, ...defined.map((c) => c.v))
          const x = linear(0, 0.5, m.l, w - m.r)
          const y = linear(lo, hi * 1.05, h - m.b, m.t)
          // break the polyline wherever the price is undefined
          const runs: [number, number][][] = []
          let run: [number, number][] = []
          for (const c of curve) {
            if (c.v === null) {
              if (run.length) runs.push(run)
              run = []
            } else run.push([x(c.d), y(c.v)])
          }
          if (run.length) runs.push(run)
          return (
            <>
              {niceTicks(lo, hi, 4).map((t) => (
                <g key={`y${t}`}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtShort(t)}
                  </text>
                </g>
              ))}
              {[0, 0.1, 0.2, 0.3, 0.4, 0.5].filter((t) => w >= 420 || t * 10 % 2 === 0).map((t) => (
                <text key={`x${t}`} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {Math.round(t * 100)}%
                </text>
              ))}
              {runs.map((r, i) => (
                <polyline key={i} points={pts(r)} fill="none" className="stroke-accent" strokeWidth={2.5} />
              ))}
              <line x1={x(s.decay)} x2={x(s.decay)} y1={m.t} y2={h - m.b} className="stroke-ink" strokeDasharray="4 3" strokeWidth={1.5} />
              {res.value !== null ? <circle cx={x(s.decay)} cy={y(res.value)} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} /> : null}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                decay δ per year
              </text>
              {res.state === 'UNDEFINED' ? (
                <text x={x(s.decay) + (s.decay > 0.3 ? -6 : 6)} y={m.t + 14} textAnchor={s.decay > 0.3 ? 'end' : 'start'} className={NOTE}>
                  no finite price here
                </text>
              ) : null}
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Price at each decay rate (gaps: no finite price)' },
          { swatch: lineSwatch('stroke-ink', '4 3'), label: 'Current decay δ' },
          { swatch: boxSwatch('bg-accent'), label: 'Current price' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 4 / I2: recurring revenue */

const I2_DEFAULTS = { adds: 50, churn: 0.018, arpu: 500, margin: 0.8, cac: 3000, disc: 0.01, months: 36, n0: 0, billing: 'monthly', prepaidDiscount: 0.16 }
const I2_HORIZON = 240

interface CashStats {
  cum: number[] // cumulative contribution, index t = month t (cum[0] = 0)
  firstPositive: number | null
  troughValue: number
  troughMonth: number | null
  returnMonth: number | null
  cumRevenueAtTrough: number | null
}

function cashStats(contribution: number[], mrr: number[]): CashStats {
  const cum = [0]
  for (let t = 1; t < contribution.length; t++) cum.push(cum[t - 1] + contribution[t])
  let firstPositive: number | null = null
  for (let t = 1; t < contribution.length; t++)
    if (contribution[t] > 0) {
      firstPositive = t
      break
    }
  let troughValue = 0
  let troughMonth: number | null = null
  for (let t = 1; t < cum.length; t++)
    if (cum[t] < troughValue) {
      troughValue = cum[t]
      troughMonth = t
    }
  let returnMonth: number | null = null
  if (troughMonth !== null) {
    for (let t = troughMonth + 1; t < cum.length; t++)
      if (cum[t] >= 0) {
        returnMonth = t
        break
      }
  }
  let cumRev: number | null = null
  if (troughMonth !== null) {
    cumRev = 0
    for (let t = 1; t <= troughMonth; t++) cumRev += mrr[t]
  }
  return { cum, firstPositive, troughValue, troughMonth, returnMonth, cumRevenueAtTrough: cumRev }
}

/** Split a series around the zero line into closed polygons (positive and negative parts), in pixel space. */
function areaPolygons(vs: number[], xPix: (t: number) => number, yPix: (v: number) => number): { pos: string[]; neg: string[] } {
  const verts: [number, number][] = []
  vs.forEach((v, t) => {
    if (t > 0 && vs[t - 1] * v < 0) verts.push([t - 1 + vs[t - 1] / (vs[t - 1] - v), 0])
    verts.push([t, v])
  })
  const y0 = yPix(0)
  const pos: string[] = []
  const neg: string[] = []
  let group: [number, number][] = []
  let sign = 0
  const close = () => {
    if (sign !== 0 && group.length >= 2) {
      const px = group.map(([t, v]) => [xPix(t), yPix(v)] as [number, number])
      ;(sign > 0 ? pos : neg).push(pts([[px[0][0], y0], ...px, [px[px.length - 1][0], y0]]))
    }
  }
  for (const vtx of verts) {
    const sg = Math.sign(vtx[1])
    if (sg !== 0 && sign !== 0 && sg !== sign) {
      close()
      group = [group[group.length - 1]]
    }
    if (sg !== 0) sign = sg
    group.push(vtx)
  }
  close()
  return { pos, neg }
}

function RecurringRevenueSimulator() {
  const [s, setS] = useState(I2_DEFAULTS)
  const set = (k: keyof typeof I2_DEFAULTS) => (v: number | string) => setS((o) => ({ ...o, [k]: v }))
  const full = useMemo(() => subscription(s.n0, s.adds, s.churn, s.arpu, s.margin, I2_HORIZON, s.cac, s.disc), [s.n0, s.adds, s.churn, s.arpu, s.margin, s.cac, s.disc])
  const stats = useMemo(() => cashStats(full.contribution, full.mrr), [full])
  const n = s.months
  const mrrSeries = full.mrr.slice(0, n + 1)
  const gpSeries = full.gross_profit.slice(0, n + 1)
  const cumSeries = stats.cum.slice(0, n + 1)
  const ssSubs = full.steady_state_subscribers
  const ssMrr = ssSubs === null ? null : ssSubs * s.arpu
  const noSteady = full.state === 'NO_STEADY_STATE'
  const prepaid = s.billing === 'prepaid'
  const cashUp = prepaid ? s.arpu * 12 * (1 - s.prepaidDiscount) : s.arpu
  const cuf = cufCac(cashUp, s.cac)
  const lifetimeShown = full.lifetime_months === null ? '—' : fmtMonths(full.lifetime_months)
  const ltvShown = full.lifetime_months === null || full.ltv === null ? '—' : fmtMoney(full.ltv)
  const ltvCacShown = full.lifetime_months === null || full.ltv_to_cac === null ? '—' : fmt2(full.ltv_to_cac)
  const payback = full.cac_payback_months === null ? 'Never' : fmtMonths(full.cac_payback_months)
  const stateWord = noSteady ? 'No steady state' : full.state === 'STATIC' ? 'Static' : 'Steady state'
  const stateExplain = noSteady
    ? 'Churn is 0 with new subscribers each month: the base grows without bound and has no ceiling.'
    : full.state === 'STATIC'
      ? 'No new subscribers and no churn: nothing changes.'
      : 'Subscribers approach adds ÷ churn.'
  return (
    <Figure
      idPrefix="wmw-recurring"
      number={NUM['recurring-revenue-simulator']}
      kind="Interactive"
      title="Recurring revenue: churn, lifetime value and the cash trough"
      evidence={['FORMAL MODEL']}
      note={
        <Note>
          Equations 2, 3 and 3a: N<sub>t+1</sub> = N<sub>t</sub>(1 − c) + a; LTV ≈ ARPU × margin ÷ (c + d); payback = CAC ÷ (ARPU × margin). Revenue
          (MRR) and cash (cumulative contribution after acquisition cost) are different things and are drawn separately. Constant churn, adds and
          prices; no fixed costs; the LTV formula is approximate. Prepaid annual revenue is a liability until it is earned.
        </Note>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <Toggle
          label="Billing"
          value={s.billing}
          onChange={set('billing')}
          options={[
            { value: 'monthly', label: 'Monthly' },
            { value: 'prepaid', label: 'Annual prepaid' },
          ]}
        />
        <ResetButton onClick={() => setS(I2_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="New subscribers per month a" value={s.adds} min={0} max={500} step={5} onChange={set('adds')} format={(v) => `${fmtCount(v)} a month`} unit="/ month" />
        <SliderField label="Monthly churn c" value={s.churn} min={0} max={0.2} step={0.001} onChange={set('churn')} format={fmtPct} inputScale={100} unit="% / month" />
        <SliderField label="Price per subscriber (ARPU)" value={s.arpu} min={0} max={2000} step={10} onChange={set('arpu')} format={fmtMoney} unit="/ month" />
        <SliderField label="Gross margin" value={s.margin} min={0} max={1} step={0.01} onChange={set('margin')} format={(v) => fmtPct(v, 0)} inputScale={100} unit="%" />
        <SliderField label="Acquisition cost per customer (CAC)" value={s.cac} min={0} max={10000} step={100} onChange={set('cac')} format={fmtMoney} unit="each" />
        <SliderField label="Monthly discount d" value={s.disc} min={0} max={0.03} step={0.001} onChange={set('disc')} format={fmtPct} inputScale={100} unit="% / month" />
        <SliderField label="Months shown" value={s.months} min={6} max={120} step={1} onChange={set('months')} format={(v) => `${nf0.format(v)} months`} unit="months" />
        <SliderField label="Starting base" value={s.n0} min={0} max={5000} step={10} onChange={set('n0')} format={(v) => `${fmtCount(v)} subscribers`} unit="subscribers" />
        {prepaid ? (
          <SliderField
            label="Annual prepaid discount"
            value={s.prepaidDiscount}
            min={0}
            max={0.5}
            step={0.01}
            onChange={set('prepaidDiscount')}
            format={(v) => fmtPct(v, 0)}
            inputScale={100}
            unit="%"
            hint="Twelve months of price paid at sign-up, less this discount."
          />
        ) : null}
      </ControlGrid>
      <GroupHeading>Steady state and unit economics</GroupHeading>
      <StatGrid cols={3}>
        <Stat label="Steady-state subscribers" value={<span data-testid="i2-ss-subs">{ssSubs === null ? '—' : fmtCount(ssSubs)}</span>} sub={ssSubs === null ? 'No ceiling when churn is 0.' : 'The ceiling a ÷ c.'} />
        <Stat label="Steady-state MRR (revenue)" value={<span data-testid="i2-ss-mrr">{ssMrr === null ? '—' : fmtMoney(ssMrr)}</span>} sub="Revenue per month at the ceiling, not cash." />
        <StateStat label="State" state={full.state} word={stateWord} explain={stateExplain} />
        <Stat label="Average lifetime" value={<span data-testid="i2-life">{lifetimeShown}</span>} sub="1 ÷ c." />
        <Stat label="Lifetime value (LTV)" value={<span data-testid="i2-ltv">{ltvShown}</span>} sub={full.lifetime_months === null ? 'No churn: the undiscounted lifetime is unbounded.' : 'Gross profit per customer, discounted.'} />
        <Stat label="CAC payback" value={<span data-testid="i2-payback">{payback}</span>} sub={full.cac_payback_months === null ? 'ARPU × margin is 0: the cost is never repaid.' : 'CAC ÷ (ARPU × margin).'} />
        <Stat label="LTV / CAC" value={<span data-testid="i2-ltvcac">{ltvCacShown}</span>} sub={s.cac === 0 ? 'No acquisition cost to compare.' : 'Lifetime value per unit of CAC.'} />
        <Stat
          label="CUF:CAC"
          value={<span data-testid="i2-cuf">{cuf === null ? '—' : fmt2(cuf)}</span>}
          sub={
            cuf === null
              ? 'No acquisition cost.'
              : `${prepaid ? 'Annual prepaid' : 'Monthly billing'}: cash up front ${fmtMoney(cashUp)} per ${fmtMoney(s.cac)} of CAC${cuf < 1 ? `, about 1 : ${fmt1(1 / cuf)}` : ''}. At 1 or more each new customer funds the next.`
          }
        />
      </StatGrid>
      <GroupHeading>Revenue, then cash</GroupHeading>
      <StatGrid cols={3}>
        <Stat label="MRR at month 12 (revenue)" value={<span data-testid="i2-mrr12">{fmtMoney(full.mrr[12])}</span>} />
        <Stat label="MRR at month 36 (revenue)" value={<span data-testid="i2-mrr36">{fmtMoney(full.mrr[36])}</span>} />
        <Stat
          label="First month with positive contribution"
          value={<span data-testid="i2-firstpos">{stats.firstPositive === null ? 'Never' : `Month ${stats.firstPositive}`}</span>}
          sub="Gross profit exceeds that month’s acquisition spend."
        />
        <Stat
          label="Cumulative cash trough"
          value={<span data-testid="i2-trough">{stats.troughMonth === null ? 'None' : fmtMoney(stats.troughValue)}</span>}
          sub={
            stats.troughMonth === null
              ? 'Cumulative cash never goes below zero.'
              : `At month ${stats.troughMonth}. Cumulative revenue by then: ${fmtMoney(stats.cumRevenueAtTrough as number)}.`
          }
          emphasis={stats.troughMonth !== null}
        />
        <Stat
          label="Cash back to zero"
          value={<span data-testid="i2-breakeven">{stats.troughMonth === null ? '—' : stats.returnMonth === null ? `Not by month ${I2_HORIZON}` : `Month ${stats.returnMonth}`}</span>}
          sub="First month the cumulative contribution is zero or higher again."
        />
      </StatGrid>
      <p className="mb-2 mt-6 text-sm text-ink-muted">Revenue (MRR) and gross profit</p>
      <ChartFrame
        label={`Monthly recurring revenue and gross profit over ${n} months. MRR reaches ${fmtMoney(mrrSeries[n])} in month ${n}.`}
        height={(w) => (w < 480 ? 200 : 240)}
      >
        {(w, h) => {
          const m = { l: 54, r: 14, t: 12, b: 30 }
          const hi = Math.max(1, ...mrrSeries, ...gpSeries)
          const x = linear(0, n, m.l, w - m.r)
          const y = linear(0, hi * 1.05, h - m.b, m.t)
          return (
            <>
              {niceTicks(0, hi, 4).map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtShort(t)}
                  </text>
                </g>
              ))}
              {niceTicks(0, n, w < 480 ? 3 : 6).map((t) => (
                <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t}
                </text>
              ))}
              <polyline points={pts(mrrSeries.map((v, t) => [x(t), y(v)]))} fill="none" className="stroke-accent" strokeWidth={2.5} />
              <polyline points={pts(gpSeries.map((v, t) => [x(t), y(v)]))} fill="none" className="stroke-ink" strokeDasharray="6 4" strokeWidth={2} />
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                month
              </text>
            </>
          )
        }}
      </ChartFrame>
      <p className="mb-2 mt-4 text-sm text-ink-muted">Cash: cumulative contribution after acquisition cost</p>
      <ChartFrame
        label={`Cumulative cash over ${n} months. ${stats.troughMonth === null ? 'It never goes below zero.' : `The trough is ${fmtMoney(stats.troughValue)} at month ${stats.troughMonth}${stats.returnMonth !== null ? ` and cash returns to zero in month ${stats.returnMonth}` : ''}.`}`}
        height={(w) => (w < 480 ? 220 : 260)}
      >
        {(w, h) => {
          const m = { l: 54, r: 14, t: 14, b: 30 }
          const lo = Math.min(0, ...cumSeries)
          const hi = Math.max(1, ...cumSeries)
          const span = hi - lo
          const x = linear(0, n, m.l, w - m.r)
          const y = linear(lo - span * 0.06, hi + span * 0.06, h - m.b, m.t)
          const { pos, neg } = areaPolygons(cumSeries, x, y)
          const tm = stats.troughMonth
          const rm = stats.returnMonth
          return (
            <>
              {niceTicks(lo, hi, 4).map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtShort(t)}
                  </text>
                </g>
              ))}
              {niceTicks(0, n, w < 480 ? 3 : 6).map((t) => (
                <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t}
                </text>
              ))}
              {neg.map((p, i) => (
                <polygon key={`n${i}`} points={p} className="fill-ink/15" />
              ))}
              {pos.map((p, i) => (
                <polygon key={`p${i}`} points={p} className="fill-accent/25" />
              ))}
              <polyline points={pts(cumSeries.map((v, t) => [x(t), y(v)]))} fill="none" className="stroke-accent" strokeWidth={2.5} />
              {tm !== null && tm <= n ? (
                <>
                  <circle cx={x(tm)} cy={y(stats.troughValue)} r={5} className="fill-ink stroke-paper" strokeWidth={1.5} />
                  <text x={x(tm)} y={y(stats.troughValue) + 20} textAnchor="middle" className={NOTE}>
                    cash trough
                  </text>
                </>
              ) : null}
              {rm !== null && rm <= n ? (
                <>
                  <circle cx={x(rm)} cy={y(0)} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} />
                  <text x={x(rm)} y={y(0) - 12} textAnchor="middle" className={NOTE}>
                    back to zero
                  </text>
                </>
              ) : null}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                month
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'MRR (revenue); cumulative cash in the lower chart' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Gross profit per month' },
          { swatch: boxSwatch('bg-ink/15'), label: 'Cash below zero (the trough)' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 3: valuation multiples (static, source data) */

const MULT = graphData.valuation_multiples_SOURCE_DATA
/** Warrillow reports multiples of monthly recurring revenue; ÷ 12 gives multiples of annual revenue. */
const MULT_ROWS = MULT.subscription_x_MRR.map(([lo, hi, why]) => ({ lo: Number(lo) / 12, hi: Number(hi) / 12, mrrLo: Number(lo), mrrHi: Number(hi), why: String(why) }))
const MULT_ROW_LABELS = ['Small subscription software', 'Larger, growing', 'Larger, fast-growing']
const TRADITIONAL_EXAMPLE = { revenue: 5_000_000, margin: 0.1, multiple: MULT.traditional_x_pretax_profit }

function ValuationMultiplesChart() {
  const profit = TRADITIONAL_EXAMPLE.revenue * TRADITIONAL_EXAMPLE.margin
  const price = profit * TRADITIONAL_EXAMPLE.multiple
  const label = `Horizontal range bars of what acquirers paid for subscription companies, as multiples of annual revenue: ${MULT_ROWS.map((r, i) => `${MULT_ROW_LABELS[i]}, ${r.lo} to ${r.hi} times annual revenue (${r.mrrLo} to ${r.mrrHi} times monthly revenue; ${r.why})`).join('; ')}. A traditional business is shown separately because its ${MULT.traditional_x_pretax_profit} times is a multiple of pretax profit, not revenue.`
  return (
    <Figure
      idPrefix="wmw-multiples"
      number={NUM['valuation-multiples-chart']}
      title="What acquirers paid, by one author’s account"
      evidence={['PRACTITIONER']}
      note={
        <>
          One author’s report of deals at one time; units differ (profit vs revenue). Source: Warrillow (2015). A multiple of profit and a multiple
          of revenue are different quantities and must not be compared bar for bar.
        </>
      }
    >
      <KindBadge>Source data: Warrillow (2015)</KindBadge>
      <ChartFrame label={label} height={(w) => MULT_ROWS.length * (w < 480 ? 58 : 52) + 38}>
        {(w, h) => {
          const narrow = w < 480
          const rowH = narrow ? 58 : 52
          const m = { l: 14, r: 14, t: 6, b: 32 }
          const x = linear(0, 8, m.l, w - m.r)
          return (
            <>
              {[0, 2, 4, 6, 8].map((t) => (
                <g key={t}>
                  <line x1={x(t)} x2={x(t)} y1={m.t} y2={h - m.b} className="stroke-line" strokeWidth={1} />
                  <text x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                    {t}×
                  </text>
                </g>
              ))}
              {MULT_ROWS.map((r, i) => {
                const top = m.t + i * rowH
                return (
                  <g key={r.why}>
                    <text x={m.l} y={top + 14} className={TICK}>
                      {MULT_ROW_LABELS[i]} · {r.mrrLo}–{r.mrrHi}× monthly revenue
                    </text>
                    <rect x={x(r.lo)} y={top + 22} width={x(r.hi) - x(r.lo)} height={20} rx={2} className={i === 0 ? 'fill-accent/35' : i === 1 ? 'fill-accent/60' : 'fill-accent'} />
                    <text x={x(r.hi) - 6} y={top + 33} textAnchor="end" dominantBaseline="middle" className={i === 0 ? 'fill-ink text-[12px]' : 'fill-paper text-[12px]'}>
                      {r.lo}–{r.hi}×
                    </text>
                  </g>
                )
              })}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                multiple of annual revenue
              </text>
            </>
          )
        }}
      </ChartFrame>
      <ul className="mt-3 space-y-1 text-sm text-ink-muted">
        {MULT_ROWS.map((r, i) => (
          <li key={r.why}>
            <span className="text-ink">{MULT_ROW_LABELS[i]}:</span> {r.why}.
          </li>
        ))}
      </ul>
      <div className="mt-5 rounded-sm border border-line-strong bg-paper px-4 py-3">
        <p className="label-mono text-ink-muted">Shown separately: a traditional business</p>
        <p className="mt-2 font-serif text-lg leading-snug text-ink">{MULT.traditional_x_pretax_profit}× pretax profit, not revenue</p>
        <p className="mt-1 text-sm leading-relaxed text-ink-muted">
          Worked example: {nf0.format(TRADITIONAL_EXAMPLE.revenue)} revenue × {fmtPct(TRADITIONAL_EXAMPLE.margin, 0)} profit margin = {nf0.format(profit)} profit;
          × {MULT.traditional_x_pretax_profit} = <span data-testid="f3-traditional">{nf0.format(Math.round(price))}</span>, which is only{' '}
          {fmt2(price / TRADITIONAL_EXAMPLE.revenue)}× its revenue.
        </p>
      </div>
    </Figure>
  )
}

/* =========================================================== Figure 5 / I3: information good, lock-in, versioning */

const I3_DEFAULTS = {
  view: 'cost',
  F: 200000,
  m: 1,
  p: 20,
  q: 15000,
  rival: 1,
  lockMc: 1,
  S: 15,
  A: 4,
  lockDisc: 0.08,
  nHigh: 1000,
  nLow: 4000,
  hPrem: 100,
  hBasic: 40,
  lPrem: 30,
  lBasic: 25,
  vMc: 0,
}

const IG_STATE: Record<string, { word: string; explain: string }> = {
  PROFIT: { word: 'Profit', explain: 'At this volume the price covers the average cost.' },
  LOSS: { word: 'Loss', explain: 'At this volume the first-copy cost has not yet been recovered.' },
  BREAKEVEN: { word: 'Break-even', explain: 'Profit is zero at this volume.' },
  NO_BREAKEVEN: { word: 'No break-even', explain: 'Price is at or below marginal cost: each copy loses money or only covers itself, so the first-copy cost is never recovered.' },
}

function InformationGoodCalculator() {
  const [s, setS] = useState(I3_DEFAULTS)
  const set = (k: keyof typeof I3_DEFAULTS) => (v: number | string) => setS((o) => ({ ...o, [k]: v }))
  return (
    <Figure
      idPrefix="wmw-info"
      number={NUM['information-good-calculator']}
      kind="Interactive"
      title="Costly to produce, cheap to reproduce"
      evidence={['FORMAL MODEL']}
      note={
        <Note>
          Equation 4: average cost AC(q) = F/q + c, break-even q* = F/(p − c). Equation 4a (lock-in): a customer is worth the present value of
          switching costs plus other advantages. Constant marginal cost; volume does not depend on price.
        </Note>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <Toggle
          label="View: average cost, lock-in or versioning"
          value={s.view}
          onChange={set('view')}
          options={[
            { value: 'cost', label: 'Cost curve' },
            { value: 'lock', label: 'Lock-in' },
            { value: 'versions', label: 'Versions' },
          ]}
        />
        <ResetButton onClick={() => setS(I3_DEFAULTS)} />
      </Toolbar>
      {s.view === 'cost' ? <CostPanel s={s} set={set} /> : s.view === 'lock' ? <LockInPanel s={s} set={set} /> : <VersioningPanel s={s} set={set} />}
    </Figure>
  )
}

type I3State = typeof I3_DEFAULTS
type I3Set = (k: keyof I3State) => (v: number | string) => void

function CostPanel({ s, set }: { s: I3State; set: I3Set }) {
  const res = informationGood(s.F, s.m, s.p, s.q)
  const view = IG_STATE[res.state]
  const clipId = useSvgId('wmw-cost-clip')
  const curve = useMemo(() => {
    const out: [number, number][] = []
    const lo = Math.log10(100)
    const hi = Math.log10(1_000_000)
    for (let i = 0; i <= 120; i++) {
      const q = 10 ** (lo + ((hi - lo) * i) / 120)
      out.push([q, s.F / q + s.m])
    }
    return out
  }, [s.F, s.m])
  return (
    <>
      <ControlGrid max={2}>
        <SliderField label="First-copy cost F" value={s.F} min={0} max={1000000} step={5000} onChange={set('F')} format={fmtMoney} unit="total" />
        <SliderField label="Marginal cost per copy c" value={s.m} min={0} max={50} step={0.5} onChange={set('m')} format={fmtMoney} unit="/ copy" />
        <SliderField label="Price per copy p" value={s.p} min={0} max={200} step={1} onChange={set('p')} format={fmtMoney} unit="/ copy" />
        <LogSliderField label="Copies sold q" value={s.q} max={1000000} onChange={(v) => set('q')(v)} format={(v) => `${fmtCount(v)} copies`} unit="copies" hint="Log-scaled slider; type any whole number from 0 to 1,000,000." />
      </ControlGrid>
      <StatGrid cols={4} className="mt-6">
        <Stat label="Average cost per copy" value={<span data-testid="i3-ac">{res.average_cost === null ? '—' : fmtMoney(res.average_cost)}</span>} sub={res.average_cost === null ? 'No copies sold yet.' : 'F ÷ q + c.'} />
        <Stat label="Profit" value={<span data-testid="i3-profit">{fmtMoney(res.profit)}</span>} sub="q (p − c) − F." emphasis={res.state === 'PROFIT'} />
        <Stat label="Break-even copies" value={<span data-testid="i3-be">{res.breakeven_copies === null ? 'No break-even' : fmtCount(res.breakeven_copies)}</span>} sub="F ÷ (p − c), when p exceeds c." />
        <StateStat label="State" state={res.state} word={view.word} explain={view.explain} />
      </StatGrid>
      <ChartFrame
        label={`Average cost per copy against copies sold on a log scale from 100 to 1,000,000, falling toward the marginal cost ${fmtMoney(s.m)}. The price line is at ${fmtMoney(s.p)}. ${res.breakeven_copies === null ? 'The price is at or below marginal cost, so average cost never falls to price.' : `The curves cross at the break-even volume of ${fmtCount(res.breakeven_copies)} copies.`}`}
        height={(w) => (w < 480 ? 230 : 280)}
      >
        {(w, h) => {
          const m = { l: 54, r: 16, t: 14, b: 38 }
          const yTop = Math.max(s.p * 1.6, s.m * 2 + 1, 5)
          const x = (q: number) => m.l + ((Math.log10(Math.max(100, q)) - 2) / 4) * (w - m.l - m.r)
          const y = linear(0, yTop, h - m.b, m.t)
          const q = s.q
          const acNow = res.average_cost
          return (
            <>
              <defs>
                <clipPath id={clipId}>
                  <rect x={m.l} y={m.t} width={w - m.l - m.r} height={h - m.t - m.b} />
                </clipPath>
              </defs>
              {niceTicks(0, yTop, 4).map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtShort(t)}
                  </text>
                </g>
              ))}
              {[100, 1000, 10000, 100000, 1000000].map((t) => (
                <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {w < 420 && (t === 1000 || t === 100000) ? '' : fmtShort(t)}
                </text>
              ))}
              <g clipPath={`url(#${clipId})`}>
                <polyline points={pts(curve.map(([qq, v]) => [x(qq), y(v)]))} fill="none" className="stroke-accent" strokeWidth={2.5} />
                <line x1={m.l} x2={w - m.r} y1={y(s.p)} y2={y(s.p)} className="stroke-ink" strokeWidth={2} />
                <line x1={m.l} x2={w - m.r} y1={y(s.m)} y2={y(s.m)} className="stroke-ink-muted" strokeDasharray="5 4" strokeWidth={1.5} />
              </g>
              <text x={w - m.r - 2} y={y(s.p) - 6} textAnchor="end" className={NOTE}>
                price
              </text>
              <text x={m.l + 6} y={y(s.m) - 6} textAnchor="start" className={TICK}>
                marginal cost
              </text>
              {res.breakeven_copies !== null && res.breakeven_copies >= 100 && res.breakeven_copies <= 1e6 ? (
                <circle cx={x(res.breakeven_copies)} cy={y(s.p)} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} />
              ) : null}
              {q >= 100 && acNow !== null && acNow <= yTop ? <circle cx={x(q)} cy={y(acNow)} r={4} className="fill-ink stroke-paper" strokeWidth={1.5} /> : null}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                copies sold (log scale)
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Average cost per copy' },
          { swatch: lineSwatch('stroke-ink'), label: 'Price' },
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: 'Marginal cost' },
          { swatch: boxSwatch('bg-accent'), label: 'Break-even volume' },
          { swatch: boxSwatch('bg-ink'), label: 'Current volume' },
        ]}
      />
    </>
  )
}

function LockInPanel({ s, set }: { s: I3State; set: I3Set }) {
  const res = lockIn(s.rival, s.lockMc, s.S, s.A, s.lockDisc)
  const stateView: Record<string, { word: string; explain: string }> = {
    PROFITABLE: { word: 'Profitable', explain: 'The incumbent can price above marginal cost without losing the customer.' },
    ZERO_MARGIN: { word: 'Zero margin', explain: 'No switching cost and no advantage: the incumbent can only match the rival price, which here equals marginal cost.' },
    LOSS: { word: 'Loss', explain: 'Even the highest price the customer accepts is below marginal cost.' },
  }
  const v = stateView[res.state]
  return (
    <>
      <ControlGrid max={3}>
        <SliderField label="Rival’s price" value={s.rival} min={0} max={200} step={1} onChange={set('rival') as (v: number) => void} format={fmtMoney} unit="/ unit" />
        <SliderField label="Marginal cost" value={s.lockMc} min={0} max={50} step={0.5} onChange={set('lockMc') as (v: number) => void} format={fmtMoney} unit="/ unit" />
        <SliderField label="Switching cost S" value={s.S} min={0} max={200} step={1} onChange={set('S') as (v: number) => void} format={fmtMoney} unit="once" />
        <SliderField label="Advantage A" value={s.A} min={0} max={100} step={1} onChange={set('A') as (v: number) => void} format={fmtMoney} unit="/ unit" />
        <SliderField label="Annual discount rate" value={s.lockDisc} min={0.01} max={0.3} step={0.005} onChange={set('lockDisc') as (v: number) => void} format={fmtPct} inputScale={100} unit="%" />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Most a customer pays on a single, last purchase" value={<span data-testid="i3-maxprice">{fmtMoney(res.max_price)}</span>} sub="Rival price + S + A." />
        <Stat label="Margin on that sale" value={<span data-testid="i3-margin">{fmtMoney(res.margin)}</span>} sub="Maximum price − marginal cost." emphasis={res.state === 'PROFITABLE'} />
        <StateStat label="State" state={res.state} word={v.word} explain={v.explain} />
        <Stat label="Present value of lock-in rent S + A" value={<span data-testid="i3-pvrent">{fmtMoney(res.pv_rent)}</span>} sub="The whole relationship, in today’s money." />
        <Stat label="Per-period premium r(S + A)" value={<span data-testid="i3-premium">{fmtMoney(res.per_period_premium as number)}</span>} sub="A year, in perpetuity." />
      </StatGrid>
      <p className="mt-4 text-sm leading-relaxed text-ink-muted">Charged on every renewal, the customer would switch once and save every period after.</p>
      <ChartFrame
        label={`Stacked bar: the rival’s price ${fmtMoney(s.rival)}, plus switching cost ${fmtMoney(s.S)}, plus advantage ${fmtMoney(s.A)}, totalling ${fmtMoney(res.max_price)}, beside marginal cost ${fmtMoney(s.lockMc)}.`}
        height={(w) => (w < 480 ? 190 : 210)}
      >
        {(w, h) => {
          const m = { l: 14, r: 14, t: 8, b: 34 }
          const hi = Math.max(res.max_price, s.lockMc, 1)
          const x = linear(0, hi * 1.05, m.l, w - m.r)
          const segs: [string, number, string][] = [
            ['Rival price', s.rival, 'fill-ink-muted/40'],
            ['Switching cost S', s.S, 'fill-accent/45'],
            ['Advantage A', s.A, 'fill-accent'],
          ]
          let acc = 0
          const rowH = 42
          return (
            <>
              {niceTicks(0, hi, 4).map((t) => (
                <g key={t}>
                  <line x1={x(t)} x2={x(t)} y1={m.t} y2={h - m.b} className="stroke-line" strokeWidth={1} />
                  <text x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                    {fmtShort(t)}
                  </text>
                </g>
              ))}
              <text x={m.l} y={m.t + 14} className={TICK}>
                Most the customer pays
              </text>
              {segs.map(([name, val, cls]) => {
                const x0 = x(acc)
                acc += val
                return (
                  <g key={name}>
                    <rect x={x0} y={m.t + 22} width={Math.max(0, x(acc) - x0)} height={rowH - 14} className={cls} />
                  </g>
                )
              })}
              <text x={m.l} y={m.t + 22 + rowH + 6 + 14} className={TICK}>
                Marginal cost
              </text>
              <rect x={x(0)} y={m.t + 22 + rowH + 6 + 20} width={Math.max(0, x(s.lockMc) - x(0))} height={rowH - 14} className="fill-ink" />
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                price per unit
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: boxSwatch('bg-ink-muted/40'), label: `Rival price ${fmtMoney(s.rival)}` },
          { swatch: boxSwatch('bg-accent/45'), label: `Switching cost S ${fmtMoney(s.S)}` },
          { swatch: boxSwatch('bg-accent'), label: `Advantage A ${fmtMoney(s.A)}` },
          { swatch: boxSwatch('bg-ink'), label: `Marginal cost ${fmtMoney(s.lockMc)}` },
        ]}
      />
    </>
  )
}

function VersioningPanel({ s, set }: { s: I3State; set: I3Set }) {
  let res: ReturnType<typeof versioning> | null = null
  try {
    res = versioning(s.nHigh, s.nLow, s.hPrem, s.hBasic, s.lPrem, s.lBasic, s.vMc)
  } catch (e) {
    if (!(e instanceof RangeError)) throw e
  }
  const stateView: Record<string, { word: string; explain: string }> = {
    VERSIONING_BETTER: { word: 'Versioning pays', explain: 'Two versions earn more than the best single price.' },
    EQUAL: { word: 'Equal', explain: 'Two versions earn exactly as much as the best single price.' },
    SINGLE_BETTER: { word: 'Single price better', explain: 'Selling one version at the best single price earns more than two versions.' },
  }
  const setN = (k: keyof I3State) => set(k) as (v: number) => void
  const v = res ? stateView[res.state] : null
  return (
    <>
      <ControlGrid max={3}>
        <SliderField label="Professionals" value={s.nHigh} min={0} max={10000} step={100} onChange={setN('nHigh')} format={fmtCount} unit="people" />
        <SliderField label="Students" value={s.nLow} min={0} max={20000} step={100} onChange={setN('nLow')} format={fmtCount} unit="people" />
        <SliderField label="Marginal cost per copy" value={s.vMc} min={0} max={50} step={0.5} onChange={setN('vMc')} format={fmtMoney} unit="/ copy" />
        <SliderField label="Professionals’ value of premium" value={s.hPrem} min={0} max={200} step={1} onChange={setN('hPrem')} format={fmtMoney} unit="per copy" />
        <SliderField label="Professionals’ value of basic" value={s.hBasic} min={0} max={200} step={1} onChange={setN('hBasic')} format={fmtMoney} unit="per copy" />
        <SliderField label="Students’ value of premium" value={s.lPrem} min={0} max={200} step={1} onChange={setN('lPrem')} format={fmtMoney} unit="per copy" />
        <SliderField label="Students’ value of basic" value={s.lBasic} min={0} max={200} step={1} onChange={setN('lBasic')} format={fmtMoney} unit="per copy" />
      </ControlGrid>
      {res === null || v === null ? (
        <p role="alert" data-testid="i3-ordering-error" className="mt-6 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm leading-relaxed text-ink">
          Model requires premium ≥ basic and professionals ≥ students. Change the valuations so that each group values the premium version at
          least as much as the basic one, professionals value each version at least as much as students do, and the premium adds at least as much
          for professionals as for students.
        </p>
      ) : (
        <>
          <StatGrid cols={3} className="mt-6">
            <Stat label="Best single price" value={<span data-testid="i3-single-price">{fmtMoney(res.single_price)}</span>} sub="One version, one price." />
            <Stat label="Profit at the single price" value={<span data-testid="i3-single-profit">{fmtMoney(res.single_profit)}</span>} />
            <StateStat label="State" state={res.state} word={v.word} explain={v.explain} />
            <Stat label="Basic version price" value={<span data-testid="i3-basic-price">{fmtMoney(res.basic_price)}</span>} sub="Set at the students’ value of basic." />
            <Stat
              label="Premium version price"
              value={<span data-testid="i3-premium-price">{fmtMoney(res.premium_price)}</span>}
              sub={`Incentive constraint: ${fmtMoney(s.hPrem)} − ${fmtMoney(res.premium_price)} = ${fmtMoney(s.hBasic)} − ${fmtMoney(res.basic_price)}.`}
            />
            <Stat label="Profit with two versions" value={<span data-testid="i3-vers-profit">{fmtMoney(res.versioned_profit)}</span>} emphasis={res.state === 'VERSIONING_BETTER'} />
            <Stat
              label="Gain from versioning"
              value={<span data-testid="i3-gain">{fmtSignedMoney(res.gain)}</span>}
              sub={res.single_profit > 0 ? `${res.gain >= 0 ? '+' : '−'}${Math.abs((res.gain / res.single_profit) * 100).toFixed(1)}% on the single-price profit.` : 'Single-price profit is 0, so no percentage.'}
            />
          </StatGrid>
          <ChartFrame
            label={`Profit with the best single price ${fmtMoney(res.single_profit)} against profit with two versions ${fmtMoney(res.versioned_profit)}.`}
            height={() => 130}
          >
            {(w) => {
              const m = { l: 14, r: 14, t: 6, b: 8 }
              const hi = Math.max(res.single_profit, res.versioned_profit, 1)
              const lo = Math.min(0, res.single_profit, res.versioned_profit)
              const x = linear(lo, hi * 1.05, m.l, w - m.r)
              const rows: [string, number, string][] = [
                ['Single price', res.single_profit, 'fill-ink-muted/50'],
                ['Two versions', res.versioned_profit, 'fill-accent'],
              ]
              return (
                <>
                  {rows.map(([name, val, cls], i) => {
                    const top = m.t + i * 58
                    const x0 = x(Math.min(0, val))
                    const x1 = x(Math.max(0, val))
                    return (
                      <g key={name}>
                        <text x={m.l} y={top + 14} className={TICK}>
                          {name}: {fmtMoney(val)}
                        </text>
                        <rect x={x0} y={top + 20} width={Math.max(1, x1 - x0)} height={22} className={cls} />
                      </g>
                    )
                  })}
                </>
              )
            }}
          </ChartFrame>
        </>
      )}
    </>
  )
}

/* =========================================================== Figure 6: patent term (static, source data) */

const PATENT = graphData.patent_term_SOURCE_DATA
const TERM = PATENT.term_years_from_filing
const IN_FORCE = PATENT.typical_in_force_years as [number, number]
/** Illustrative grant date: the middle of the typical in-force span measured back from the 20-year end. */
const GRANT_YEAR = TERM - (IN_FORCE[0] + IN_FORCE[1]) / 2
/** Maintenance-fee windows in years after grant: payable window of six months, then a six-month surcharge grace. */
const FEE_WINDOWS = [3, 7, 11]

function PatentTermTimeline() {
  const [ref, width] = useContainerWidth()
  const label = `Timeline of a United States utility patent over ${TERM} years from filing. Pending from filing to grant, about ${GRANT_YEAR} years, with no enforcement. In force from grant until ${TERM} years after filing, which is ${IN_FORCE[0]} to ${IN_FORCE[1]} years in practice. Maintenance fees fall due at ${FEE_WINDOWS.map((f) => `${f} to ${f + 0.5}`).join(', ')} years after grant, each with a six-month surcharge grace period; the patent lapses if a fee is unpaid.`
  const h = 204
  const m = { l: 14, r: 14, t: 20, b: 34 }
  const x = linear(0, TERM, m.l, width - m.r)
  const barY = 72
  const barH = 34
  const feeLabels = width >= 560
  return (
    <Figure
      idPrefix="wmw-patent"
      number={NUM['patent-term-timeline']}
      title="The life of a United States utility patent"
      evidence={['PRACTITIONER']}
      note={
        <>
          Source: Pressman (2020). United States; other countries differ. Grant is drawn at about year {GRANT_YEAR} for illustration. The fee dates,
          the six-month surcharge grace and the lapse rule were checked against USPTO maintenance-fee guidance and MPEP 2701 on 2026-12-21. A
          provisional application’s filing date does not start the 20-year term. Patent term adjustment is not modelled. Design patents last{' '}
          {PATENT.design_patent_years_from_grant} years from grant.
        </>
      }
    >
      <KindBadge>Source data: Pressman (2020), United States</KindBadge>
      <div ref={ref} className="w-full">
        <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={label} className="block max-w-full">
          {[0, 5, 10, 15, 20].map((t) => (
            <g key={t}>
              <line x1={x(t)} x2={x(t)} y1={barY + barH} y2={barY + barH + 5} className="stroke-ink-muted" strokeWidth={1} />
              <text x={x(t)} y={barY + barH + 20} textAnchor={t === 0 ? 'start' : t === TERM ? 'end' : 'middle'} className={TICK}>
                {t === 0 ? '0 (filing)' : t === TERM ? '20' : t}
              </text>
            </g>
          ))}
          <text x={width - m.r} y={h - 6} textAnchor="end" className={AXIS_LABEL}>
            years from filing
          </text>
          <rect x={x(0)} y={barY} width={x(GRANT_YEAR) - x(0)} height={barH} className="fill-ink/15 stroke-line-strong" strokeWidth={1} />
          <rect x={x(GRANT_YEAR)} y={barY} width={x(TERM) - x(GRANT_YEAR)} height={barH} className="fill-accent/35 stroke-accent" strokeWidth={1.5} />
          <text x={x(0)} y={barY - 30} className={NOTE}>
            Pending
          </text>
          <line x1={x(0) + 2} x2={x(0) + 2} y1={barY - 25} y2={barY - 2} className="stroke-line-strong" strokeWidth={1} />
          <text x={x(GRANT_YEAR) + 6} y={barY - 8} className={NOTE}>
            {feeLabels ? `Granted: in force, ${IN_FORCE[0]}–${IN_FORCE[1]} years in practice` : `In force, ${IN_FORCE[0]}–${IN_FORCE[1]} years`}
          </text>
          <line x1={x(GRANT_YEAR)} x2={x(GRANT_YEAR)} y1={barY - 6} y2={barY + barH + 6} className="stroke-ink" strokeWidth={2} />
          {FEE_WINDOWS.map((f, i) => {
            const a = GRANT_YEAR + f
            return (
              <g key={f}>
                <rect x={x(a)} y={barY + barH - 12} width={x(a + 0.5) - x(a)} height={12} className="fill-ink" />
                <rect x={x(a + 0.5)} y={barY + barH - 12} width={x(a + 1) - x(a + 0.5)} height={12} className="fill-ink/40" />
                <line x1={x(a)} x2={x(a)} y1={barY + barH} y2={barY + barH + 34} className="stroke-ink" strokeWidth={1} />
                {feeLabels ? (
                  <text x={x(a) + 3} y={barY + barH + 46} textAnchor="start" className={TICK}>
                    fee {i + 1}: {f}–{f + 0.5} yr
                  </text>
                ) : (
                  <text x={x(a) + 3} y={barY + barH + 46} textAnchor="start" className={TICK}>
                    fee {i + 1}
                  </text>
                )}
              </g>
            )
          })}
          <text x={x(TERM)} y={barY + barH + 68} textAnchor="end" className={NOTE}>
            Expires 20 years from filing
          </text>
        </svg>
      </div>
      <Legend
        items={[
          { swatch: boxSwatch('bg-ink/15'), label: 'Pending: no enforcement yet' },
          { swatch: boxSwatch('bg-accent/35'), label: 'In force until 20 years from filing' },
          { swatch: boxSwatch('bg-ink'), label: 'Maintenance fee window (six months), counted from grant' },
          { swatch: boxSwatch('bg-ink/40'), label: 'Surcharge grace (six months); lapses if unpaid' },
        ]}
      />
      <p className="mt-3 text-sm text-ink-muted">United States; other countries differ.</p>
    </Figure>
  )
}

/* =========================================================== Figure 7 / I4: royalty stream */

type GuaranteeMode = 'floor' | 'cumulative' | 'return'
const I4_DEFAULTS = { units: 1000000, price: 5, rate: 0.05, decay: 0.15, years: 10, disc: 0.08, guarantee: 0, upfront: 0, mode: 'floor' as GuaranteeMode }
const I4_PRESET = { ...I4_DEFAULTS, units: 200000, price: 10, rate: 0.05, decay: 0.2, guarantee: 50000, upfront: 15000 }
const GUARANTEE_TEXT: Record<GuaranteeMode, string> = {
  floor: 'Yearly floor (upper bound): the licensee pays at least the guarantee every year.',
  cumulative: 'Cumulative over the term (Raugust): one guarantee of guarantee × years, royalties credited against it, any shortfall paid at the end.',
  return: 'Licensee may return the rights (Key): pays while royalties reach the guarantee, then walks away and nothing is paid after.',
}

function stateOf(npv: number, pv: number, upfront: number): RoyaltyState {
  const tol = 1e-12 * Math.max(1, pv, upfront)
  return npv > tol ? 'WORTH_IT' : Math.abs(npv) <= tol ? 'BREAKEVEN' : 'NOT_WORTH_IT'
}

function RoyaltyStreamCalculator() {
  const [s, setS] = useState<typeof I4_DEFAULTS>(I4_DEFAULTS)
  const set = (k: keyof typeof I4_DEFAULTS) => (v: number | string) => setS((o) => ({ ...o, [k]: v }))
  const stream = royaltyStream(s.units, s.price, s.rate, s.decay, s.years, s.disc, s.guarantee, s.upfront)
  const variants = royaltyGuaranteeVariants(s.units, s.price, s.rate, s.decay, s.years, s.disc, s.guarantee)
  const raw = useMemo(() => Array.from({ length: s.years }, (_, i) => s.rate * s.price * s.units * (1 - s.decay) ** i), [s.rate, s.price, s.units, s.decay, s.years])
  const exitYear = variants.walk_away_exit_year
  // what is actually paid each year, and the lump paid at the end, under each reading
  const paid = raw.map((r, i) => (s.mode === 'floor' ? Math.max(s.guarantee, r) : s.mode === 'cumulative' ? r : exitYear !== null && i + 1 >= exitYear ? 0 : r))
  const shortfall = s.mode === 'cumulative' ? variants.cumulative_shortfall : 0
  const pv = s.mode === 'floor' ? stream.pv : s.mode === 'cumulative' ? variants.pv_cumulative : variants.pv_walk_away
  const total = paid.reduce((a, b) => a + b, 0) + shortfall
  const npv = pv - s.upfront
  const state: RoyaltyState = s.mode === 'floor' ? stream.state : stateOf(npv, pv, s.upfront)
  const stateView: Record<RoyaltyState, { word: string; explain: string }> = {
    WORTH_IT: { word: 'Worth it', explain: 'Present value exceeds the up-front cost.' },
    BREAKEVEN: { word: 'Break-even', explain: 'Present value equals the up-front cost.' },
    NOT_WORTH_IT: { word: 'Not worth it', explain: 'Present value is below the up-front cost.' },
  }
  const sv = stateView[state]
  const preset = s.units === I4_PRESET.units && s.price === I4_PRESET.price && s.rate === I4_PRESET.rate && s.decay === I4_PRESET.decay && s.guarantee === I4_PRESET.guarantee && s.upfront === I4_PRESET.upfront
    ? 'small'
    : s.units === I4_DEFAULTS.units && s.price === I4_DEFAULTS.price && s.rate === I4_DEFAULTS.rate && s.decay === I4_DEFAULTS.decay && s.guarantee === 0 && s.upfront === 0
      ? 'raugust'
      : ''
  const applyPreset = (v: string) => setS((o) => ({ ...(v === 'small' ? I4_PRESET : I4_DEFAULTS), mode: o.mode }))
  return (
    <Figure
      idPrefix="wmw-royalty"
      number={NUM['royalty-stream-calculator']}
      kind="Interactive"
      title="A royalty stream: rate, decay, term and guarantee"
      evidence={['FORMAL MODEL']}
      note={
        <Note>
          Equation 5: royalty<sub>t</sub> = max(guarantee, rate × price × units × (1 − decay)<sup>t−1</sup>), discounted at the chosen rate. Guarantees
          are negotiated, often about 50% of expected royalties. Constant rate and decay; patent term per US rules (Pressman 2020); no audits,
          deductions or advances.
        </Note>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <Toggle
          label="Preset"
          value={preset}
          onChange={applyPreset}
          options={[
            { value: 'raugust', label: 'Raugust example' },
            { value: 'small', label: 'Small licence' },
          ]}
        />
        <Toggle
          label="Guarantee reading"
          value={s.mode}
          onChange={(v) => set('mode')(v)}
          options={[
            { value: 'floor', label: 'Floor' },
            { value: 'cumulative', label: 'Cumulative' },
            { value: 'return', label: 'Return' },
          ]}
        />
        <ResetButton onClick={() => setS(I4_DEFAULTS)} />
      </Toolbar>
      <p className="-mt-2 mb-5 text-sm leading-relaxed text-ink-muted" data-testid="i4-mode-text">
        {GUARANTEE_TEXT[s.mode]} The “Small licence” preset is a smaller licence with a guarantee: 200,000 units at 10, 20% decay, guarantee 50,000, up-front cost 15,000.
      </p>
      <ControlGrid max={3}>
        <SliderField label="First-year units" value={s.units} min={0} max={2000000} step={10000} onChange={set('units')} format={fmtCount} unit="units" />
        <SliderField label="Wholesale price" value={s.price} min={0} max={100} step={0.5} onChange={set('price')} format={fmtMoney} unit="/ unit" />
        <SliderField label="Royalty rate" value={s.rate} min={0} max={0.2} step={0.005} onChange={set('rate')} format={fmtPct} inputScale={100} unit="%" />
        <SliderField label="Annual sales decay" value={s.decay} min={0} max={0.5} step={0.01} onChange={set('decay')} format={(v) => fmtPct(v, 0)} inputScale={100} unit="% / year" />
        <SliderField label="Years of royalties" value={s.years} min={0} max={20} step={1} onChange={set('years')} format={fmtYears} unit="years" />
        <SliderField label="Discount rate" value={s.disc} min={0} max={0.2} step={0.005} onChange={set('disc')} format={fmtPct} inputScale={100} unit="%" />
        <SliderField label="Guaranteed minimum" value={s.guarantee} min={0} max={500000} step={5000} onChange={set('guarantee')} format={fmtMoney} unit="/ year" />
        <SliderField label="Up-front cost" value={s.upfront} min={0} max={200000} step={1000} onChange={set('upfront')} format={fmtMoney} unit="once" />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Year-1 royalty" value={<span data-testid="i4-year1">{paid.length ? fmtMoney(paid[0]) : '—'}</span>} sub="Rate × price × first-year units, lifted to any floor." />
        <Stat label="Total royalties" value={<span data-testid="i4-total">{fmtMoney(total)}</span>} sub="Undiscounted." />
        <Stat label="Present value (PV)" value={<span data-testid="i4-pv">{fmtMoney(pv)}</span>} sub="Discounted at the chosen rate." />
        <Stat label="Net present value (NPV)" value={<span data-testid="i4-npv">{fmtSignedMoney(npv)}</span>} sub="PV minus up-front cost." emphasis={state === 'WORTH_IT'} />
        <StateStat label="State" state={state} word={sv.word} explain={sv.explain} />
        <Stat
          label="Guarantee binds from"
          value={<span data-testid="i4-binds">{s.guarantee > 0 && exitYear !== null ? `Year ${exitYear}` : s.guarantee > 0 ? 'Never' : '—'}</span>}
          sub={s.guarantee > 0 ? 'First year royalties fall below the guarantee.' : 'No guarantee set.'}
        />
      </StatGrid>
      <GroupHeading>Present value under each reading of the guarantee</GroupHeading>
      <StatGrid cols={3}>
        <Stat label="Yearly floor" value={<span data-testid="i4-pv-floor">{fmtMoney(variants.pv_yearly_floor)}</span>} sub="An upper bound." emphasis={s.mode === 'floor'} />
        <Stat
          label="Cumulative (Raugust)"
          value={<span data-testid="i4-pv-cum">{fmtMoney(variants.pv_cumulative)}</span>}
          sub={`Shortfall paid at the end: ${fmtMoney(variants.cumulative_shortfall)}.`}
          emphasis={s.mode === 'cumulative'}
        />
        <Stat
          label="Rights returned (Key)"
          value={<span data-testid="i4-pv-return">{fmtMoney(variants.pv_walk_away)}</span>}
          sub={exitYear === null ? 'No exit: royalties never fall below the guarantee.' : `Licensee exits in year ${exitYear}.`}
          emphasis={s.mode === 'return'}
        />
      </StatGrid>
      <ChartFrame
        label={`Royalties paid in each of ${s.years} years under the ${s.mode === 'floor' ? 'yearly floor' : s.mode === 'cumulative' ? 'cumulative' : 'rights returned'} reading. Year 1 pays ${paid.length ? fmtMoney(paid[0]) : 'nothing'}. ${s.guarantee > 0 ? `The guarantee is ${fmtMoney(s.guarantee)} a year.` : 'There is no guarantee.'}`}
        height={(w) => (w < 480 ? 230 : 280)}
      >
        {(w, h) => {
          const m = { l: 54, r: 14, t: 14, b: 34 }
          const hi = Math.max(1, s.guarantee, ...paid, ...raw)
          const n = Math.max(1, s.years)
          const x = linear(0, n, m.l, w - m.r)
          const y = linear(0, hi * 1.08, h - m.b, m.t)
          const bw = Math.max(2, ((w - m.l - m.r) / n) * 0.7)
          return (
            <>
              {niceTicks(0, hi, 4).map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtShort(t)}
                  </text>
                </g>
              ))}
              {paid.map((v, i) => {
                const cx = x(i + 0.5)
                const lifted = s.mode === 'floor' && s.guarantee > raw[i] + 1e-9
                const returned = s.mode === 'return' && exitYear !== null && i + 1 >= exitYear
                return (
                  <g key={i}>
                    <rect x={cx - bw / 2} y={y(Math.min(v, raw[i]))} width={bw} height={Math.max(0, y(0) - y(Math.min(v, raw[i])))} className="fill-accent/40" />
                    {lifted ? <rect x={cx - bw / 2} y={y(v)} width={bw} height={Math.max(0, y(raw[i]) - y(v))} className="fill-accent" /> : null}
                    {returned ? <rect x={cx - bw / 2} y={y(raw[i])} width={bw} height={Math.max(0, y(0) - y(raw[i]))} className="fill-none stroke-ink-muted" strokeDasharray="3 3" strokeWidth={1} /> : null}
                    {(i + 1) % (w < 480 && n > 10 ? 2 : 1) === 0 ? (
                      <text x={cx} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                        {i + 1}
                      </text>
                    ) : null}
                  </g>
                )
              })}
              {shortfall > 0 && paid.length ? (
                <rect x={x(n - 0.5) - bw / 2} y={y(paid[paid.length - 1] + shortfall)} width={bw} height={Math.max(0, y(paid[paid.length - 1]) - y(paid[paid.length - 1] + shortfall))} className="fill-none stroke-accent" strokeDasharray="3 3" strokeWidth={1.5} />
              ) : null}
              {s.guarantee > 0 ? (
                <>
                  <line x1={m.l} x2={w - m.r} y1={y(s.guarantee)} y2={y(s.guarantee)} className="stroke-ink" strokeDasharray="6 4" strokeWidth={1.75} />
                  <text x={w - m.r - 2} y={y(s.guarantee) - 6} textAnchor="end" className={NOTE}>
                    guarantee
                  </text>
                </>
              ) : null}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                year
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: boxSwatch('bg-accent/40'), label: 'Royalty paid' },
          { swatch: boxSwatch('bg-accent'), label: 'Lifted to the guarantee' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Guaranteed minimum' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 8 / I5: content library */

const I5_DEFAULTS = { items: 4, v0: 300, decay: 0.05, rpv: 0.02, months: 48, mode: 'keep', stop: 24 }

function ContentLibraryCalculator() {
  const [s, setS] = useState(I5_DEFAULTS)
  const set = (k: keyof typeof I5_DEFAULTS) => (v: number | string) => setS((o) => ({ ...o, [k]: v }))
  const stopAt = s.mode === 'stop' ? Math.min(s.stop, s.months) : null
  const keep = contentLibrary(s.items, s.v0, s.decay, s.rpv, s.months)
  const cur = stopAt === null ? keep : contentLibrary(s.items, s.v0, s.decay, s.rpv, s.months, stopAt)
  const income24 = s.months >= 24 ? cur.income[23] : null
  const incomeEnd = cur.income[s.months - 1]
  const stateWord = cur.state === 'STEADY_STATE' ? 'Steady state' : 'No steady state'
  const stateExplain =
    cur.state === 'STEADY_STATE'
      ? 'Income approaches items × visits per item × revenue per visit ÷ decay while you keep publishing.'
      : 'Decay is 0: nothing leaks, so the library only grows and has no ceiling.'
  const hl = cur.half_life_months
  return (
    <Figure
      idPrefix="wmw-content"
      number={NUM['content-library-calculator']}
      kind="Interactive"
      title="Content: a stock that leaks"
      evidence={['FORMAL MODEL']}
      note={
        <Note>
          Equation 6: V<sub>t+1</sub> = (1 − d) V<sub>t</sub> + items × visits per item; steady state = items × visits ÷ d; half-life = ln 2 ÷ −ln(1 − d).
          Uniform items and decay; no compounding through search; constant revenue per visit.
        </Note>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <Toggle
          label="Publishing"
          value={s.mode}
          onChange={set('mode')}
          options={[
            { value: 'keep', label: 'Keep going' },
            { value: 'stop', label: 'Stop' },
          ]}
        />
        <ResetButton onClick={() => setS(I5_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Items published per month" value={s.items} min={0} max={30} step={1} onChange={set('items')} format={fmtCount} unit="/ month" />
        <SliderField label="First-month visits per item" value={s.v0} min={0} max={5000} step={50} onChange={set('v0')} format={fmtCount} unit="visits" />
        <SliderField label="Monthly decay" value={s.decay} min={0} max={0.3} step={0.005} onChange={set('decay')} format={fmtPct} inputScale={100} unit="% / month" />
        <SliderField label="Revenue per visit" value={s.rpv} min={0} max={0.1} step={0.005} onChange={set('rpv')} format={(v) => fmtMoney(v)} unit="/ visit" />
        <SliderField label="Months shown" value={s.months} min={12} max={120} step={1} onChange={set('months')} format={(v) => `${nf0.format(v)} months`} unit="months" />
        {s.mode === 'stop' ? (
          <SliderField label="Stop publishing after month" value={Math.min(s.stop, s.months)} min={0} max={s.months} step={1} onChange={set('stop')} format={(v) => `month ${nf0.format(v)}`} unit="month" />
        ) : null}
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Steady-state visits" value={<span data-testid="i5-ss-visits">{keep.steady_state_visits === null ? '—' : fmtCount(keep.steady_state_visits)}</span>} sub="Per month, if you never stop." />
        <Stat label="Steady-state income" value={<span data-testid="i5-ss-income">{keep.steady_state_income === null ? '—' : fmtMoney(keep.steady_state_income)}</span>} sub="Per month, if you never stop." emphasis />
        <StateStat label="State" state={cur.state} word={stateWord} explain={stateExplain} />
        <Stat label="Income at month 24" value={<span data-testid="i5-m24">{income24 === null ? '—' : fmtMoney(income24)}</span>} sub={income24 === null ? 'Shown months end before month 24.' : 'Per month.'} />
        <Stat label={`Income at month ${s.months}`} value={<span data-testid="i5-end">{fmtMoney(incomeEnd)}</span>} sub={stopAt === null ? 'Per month, still publishing.' : `Per month, after stopping at month ${stopAt}.`} />
        <Stat label="Half-life after stopping" value={<span data-testid="i5-halflife">{hl === null ? '—' : fmtMonths(hl)}</span>} sub={hl === null ? 'With no decay the income never fades.' : 'Time for the income to halve once publication stops.'} />
      </StatGrid>
      {stopAt !== null ? (
        <p className="mt-4 text-sm leading-relaxed text-ink-muted" data-testid="i5-stop-note">
          Keeping going instead would give {fmtMoney(keep.income[s.months - 1])} a month at month {s.months}, against {fmtMoney(incomeEnd)} after stopping.
        </p>
      ) : null}
      <ChartFrame
        label={`Monthly income over ${s.months} months. If you keep publishing it reaches ${fmtMoney(keep.income[s.months - 1])} in month ${s.months}${stopAt !== null ? `; if you stop after month ${stopAt} it falls to ${fmtMoney(incomeEnd)}` : ''}.`}
        height={(w) => (w < 480 ? 230 : 280)}
      >
        {(w, h) => {
          const m = { l: 54, r: 14, t: 14, b: 34 }
          const hi = Math.max(1e-9, ...keep.income)
          const x = linear(1, s.months, m.l, w - m.r)
          const y = linear(0, hi * 1.06, h - m.b, m.t)
          const line = (a: number[]) => pts(a.map((v, i) => [x(i + 1), y(v)]))
          return (
            <>
              {niceTicks(0, hi, 4).map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtShort(t)}
                  </text>
                </g>
              ))}
              {niceTicks(0, s.months, w < 480 ? 3 : 6).filter((t) => t >= 1).map((t) => (
                <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t}
                </text>
              ))}
              {keep.steady_state_income !== null && keep.steady_state_income <= hi * 1.06 ? (
                <line x1={m.l} x2={w - m.r} y1={y(keep.steady_state_income)} y2={y(keep.steady_state_income)} className="stroke-ink-muted" strokeDasharray="2 4" strokeWidth={1} />
              ) : null}
              <polyline points={line(keep.income)} fill="none" className="stroke-accent" strokeWidth={2.5} />
              {stopAt !== null ? (
                <>
                  <polyline points={line(cur.income)} fill="none" className="stroke-ink" strokeDasharray="6 4" strokeWidth={2} />
                  {stopAt >= 1 ? <line x1={x(stopAt)} x2={x(stopAt)} y1={m.t} y2={h - m.b} className="stroke-ink-muted" strokeWidth={1} /> : null}
                </>
              ) : null}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                month
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Keep publishing' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Stop publishing' },
          { swatch: lineSwatch('stroke-ink-muted', '2 4'), label: 'Steady-state income' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 9 / I6: build or work */

const I6_DEFAULTS = { hours: 500, wage: 30, capital: 2000, cash: 10000, decay: 0.2, upkeep: 40, disc: 0.08, years: 8, p: 1 }

function BuildOrWorkCalculator() {
  const [s, setS] = useState(I6_DEFAULTS)
  const set = (k: keyof typeof I6_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const res: BuildOrWorkResult = buildOrWork(s.hours, s.wage, s.capital, s.cash, s.decay, s.upkeep, s.disc, s.years, s.p)
  const works = buildOrWork(s.hours, s.wage, s.capital, s.cash, s.decay, s.upkeep, s.disc, s.years, 1)
  const cost0 = s.hours * s.wage + s.capital
  const path = useMemo(() => {
    const gross: number[] = [-cost0]
    const net: number[] = [-cost0]
    for (let t = 1; t <= s.years; t++) {
      const df = (1 + s.disc) ** t
      gross.push(gross[t - 1] + (s.cash * (1 - s.decay) ** (t - 1)) / df)
      net.push(net[t - 1] + (s.cash * (1 - s.decay) ** (t - 1) - s.upkeep * s.wage) / df)
    }
    return { gross, net }
  }, [cost0, s.years, s.disc, s.cash, s.decay, s.upkeep, s.wage])
  const verdict = {
    BUILD: { word: 'Build', explain: 'Expected NPV is positive: building beats spending the same hours at your own value of an hour.' },
    INDIFFERENT: { word: 'Indifferent', explain: 'Expected NPV is zero.' },
    WORK: { word: 'Work', explain: 'Expected NPV is negative: keep working at the value of an hour.' },
  }[res.state]
  const pStar = res.breakeven_p
  const pStarValue = pStar === null ? 'Never' : res.breakeven_p_state === 'NOT_REACHABLE' ? 'Not reachable' : fmtPct(pStar, 1)
  const pStarSub =
    pStar === null
      ? 'Never: the asset loses money even if it works.'
      : res.breakeven_p_state === 'NOT_REACHABLE'
        ? `Not reachable: even certain success is not enough (it would take ${fmtPct(pStar, 0)}).`
        : 'The success probability at which the expected NPV is zero.'
  const oneDraw = s.p > 0 && s.p < 1
  const successDraw = works.npv
  const failureDraw = -cost0
  return (
    <Figure
      idPrefix="wmw-build"
      number={NUM['build-or-work-calculator']}
      kind="Interactive"
      title="Build an asset, or keep working?"
      evidence={['FORMAL MODEL']}
      note={
        <Note>
          Equations 7 and 7′: expected NPV = p × (PV of cash − PV of upkeep) − (build hours × value of an hour + capital). One probability p, known at
          the start; a failed asset earns nothing and needs no upkeep. Risk-neutral expected value with certain cash flows if it works and a constant
          wage. Let the discount rate price waiting, not failure, or the risk is counted twice.
        </Note>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I6_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Build hours" value={s.hours} min={0} max={5000} step={10} onChange={set('hours')} format={(v) => `${fmtCount(v)} hours`} unit="hours" />
        <SliderField label="Value of an hour" value={s.wage} min={0} max={200} step={1} onChange={set('wage')} format={fmtMoney} unit="/ hour" />
        <SliderField label="Capital" value={s.capital} min={0} max={100000} step={500} onChange={set('capital')} format={fmtMoney} unit="once" />
        <SliderField label="First-year cash if it works" value={s.cash} min={0} max={100000} step={500} onChange={set('cash')} format={fmtMoney} unit="/ year" />
        <SliderField label="Annual decay" value={s.decay} min={0} max={0.8} step={0.01} onChange={set('decay')} format={(v) => fmtPct(v, 0)} inputScale={100} unit="% / year" />
        <SliderField label="Upkeep hours per year" value={s.upkeep} min={0} max={500} step={5} onChange={set('upkeep')} format={(v) => `${fmtCount(v)} hours a year`} unit="hours" />
        <SliderField label="Discount rate" value={s.disc} min={0} max={0.2} step={0.005} onChange={set('disc')} format={fmtPct} inputScale={100} unit="%" />
        <SliderField label="Life" value={s.years} min={0} max={30} step={1} onChange={set('years')} format={fmtYears} unit="years" />
        <SliderField label="Probability the asset works p" value={s.p} min={0} max={1} step={0.01} onChange={set('p')} format={(v) => fmtPct(v, 0)} inputScale={100} unit="%" />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Expected NPV" value={<span data-testid="i6-npv">{fmtSignedMoney(res.npv)}</span>} sub={s.p === 1 ? 'Equals the NPV if it works, since p = 100%.' : 'Probability-weighted, net of build cost.'} emphasis={res.state === 'BUILD'} />
        <StateStat label="Verdict" state={res.state} word={verdict.word} explain={verdict.explain} />
        <Stat label="Success probability needed" value={<span data-testid="i6-pstar" data-state={res.breakeven_p_state ?? 'NEVER'}>{pStarValue}</span>} sub={pStarSub} />
        <Stat
          label="Break-even first-year cash at this p"
          value={<span data-testid="i6-becash">{res.breakeven_cash0 === null ? '—' : fmtMoney(res.breakeven_cash0)}</span>}
          sub={res.breakeven_cash0 === null ? (s.p === 0 ? 'At p = 0 no cash level pays back the build cost.' : 'The life is 0 years: no cash arrives.') : `Compare ${fmtMoney(s.cash)} entered.`}
        />
        <Stat
          label="Expected cash per hour"
          value={<span data-testid="i6-exp-hourly">{res.expected_hourly_return === null ? '—' : fmt2(res.expected_hourly_return)}</span>}
          sub={`Against ${fmtMoney(s.wage)} for an hour of your own time.`}
        />
      </StatGrid>
      <GroupHeading>If it works</GroupHeading>
      <StatGrid cols={4}>
        <Stat label="NPV if it works" value={<span data-testid="i6-npv-works">{fmtSignedMoney(works.npv)}</span>} />
        <Stat label="Total cash" value={<span data-testid="i6-total">{fmtMoney(res.total_cash)}</span>} sub="Undiscounted, over the life." />
        <Stat label="Hours up front" value={<span data-testid="i6-share">{res.passive_share === null ? '—' : fmtPct(res.passive_share, 1)}</span>} sub="Share of lifetime hours spent building." />
        <Stat label="Cash per hour, if it works" value={<span data-testid="i6-hourly">{res.hourly_return === null ? '—' : fmt2(res.hourly_return)}</span>} sub="Cash less capital, per hour." />
      </StatGrid>
      {oneDraw ? (
        <p className="mt-4 text-sm leading-relaxed text-ink-muted" data-testid="i6-one-draw">
          One attempt gets one draw: {fmtSignedMoney(successDraw)} or {fmtSignedMoney(failureDraw)} at these inputs. The expected value is an average over many
          attempts, not what one attempt returns.
        </p>
      ) : null}
      <ChartFrame
        label={`Discounted cumulative value of the success path over ${s.years} years, starting at ${fmtMoney(-cost0)} and ending at ${fmtMoney(works.npv)}. The reference line is the expected NPV ${fmtMoney(res.npv)} at success probability ${fmtPct(s.p, 0)}.`}
        height={(w) => (w < 480 ? 240 : 290)}
      >
        {(w, h) => {
          const m = { l: 56, r: 14, t: 14, b: 34 }
          const all = [...path.gross, ...path.net, res.npv, 0]
          const lo = Math.min(...all)
          const hi = Math.max(...all)
          const span = hi - lo || 1
          const n = Math.max(1, s.years)
          const x = linear(0, n, m.l, w - m.r)
          const y = linear(lo - span * 0.06, hi + span * 0.06, h - m.b, m.t)
          const grey = s.p === 0
          const upper = path.gross.map((v, t) => [x(t), y(v)] as [number, number])
          const lower = path.net.map((v, t) => [x(t), y(v)] as [number, number])
          return (
            <>
              {niceTicks(lo, hi, 4).map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtShort(t)}
                  </text>
                </g>
              ))}
              {niceTicks(0, n, w < 480 ? 3 : 6).filter((t) => Number.isInteger(t)).map((t) => (
                <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t}
                </text>
              ))}
              {s.years > 0 ? <polygon points={pts([...upper, ...[...lower].reverse()])} className={grey ? 'fill-ink/10' : 'fill-ink/15'} /> : null}
              <polyline points={pts(lower)} fill="none" className={grey ? 'stroke-ink-muted/50' : 'stroke-accent'} strokeWidth={2.5} />
              {s.years === 0 ? <circle cx={x(0)} cy={y(-cost0)} r={4} className={grey ? 'fill-ink-muted' : 'fill-accent'} /> : null}
              <line x1={m.l} x2={w - m.r} y1={y(res.npv)} y2={y(res.npv)} className="stroke-ink" strokeDasharray="6 4" strokeWidth={1.75} />
              <text x={w - m.r - 2} y={y(res.npv) + (res.npv >= (lo + hi) / 2 ? 16 : -6)} textAnchor="end" className={NOTE}>
                expected NPV
              </text>
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                year
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch(s.p === 0 ? 'stroke-ink-muted/50' : 'stroke-accent'), label: s.p === 0 ? 'Success path (greyed: it never works at p = 0)' : 'Cumulative discounted value if it works' },
          { swatch: boxSwatch('bg-ink/15'), label: 'Upkeep band (discounted upkeep hours at your value of an hour)' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Expected NPV at this p' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== cover */

export function WhenMoneyWorksWithoutYouCover() {
  const W = 960
  const H = 400
  return (
    <figure className="mb-10">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="wmw-cover-desc" className="block h-auto w-full rounded-sm border border-line bg-paper">
        <desc id="wmw-cover-desc">A moon over a small tank that drips at the bottom and evaporates at the top.</desc>
        {/* crescent moon */}
        <circle cx={480} cy={82} r={46} className="fill-accent" />
        <circle cx={498} cy={70} r={40} className="fill-paper" />
        {/* evaporation above the tank */}
        {[420, 480, 540].map((x, i) => (
          <path key={x} d={`M ${x} ${180 - i * 4} q 9 -10 0 -20 q -9 -10 0 -20`} fill="none" className="stroke-line-strong" strokeWidth={2} strokeDasharray="3 5" opacity={0.7} />
        ))}
        {/* tank */}
        <rect x={380} y={196} width={200} height={130} rx={6} className="fill-paper stroke-ink" strokeWidth={3} />
        <rect x={382} y={236} width={196} height={88} className="fill-accent-soft" />
        <line x1={382} x2={578} y1={236} y2={236} className="stroke-accent" strokeWidth={3} />
        {/* the drip */}
        <line x1={480} y1={326} x2={480} y2={352} className="stroke-accent" strokeWidth={4} strokeLinecap="round" />
        <path d="M 480 362 q -7 10 0 16 q 7 -6 0 -16 Z" className="fill-accent" />
      </svg>
      <figcaption className="mt-2 text-sm text-ink-faint">Cover: an asset is a tank. It is filled up front, it drips income, and it evaporates.</figcaption>
    </figure>
  )
}

/* =========================================================== dispatch */

export function WhenMoneyWorksWithoutYouVisual({ id }: { id: string }) {
  switch (id) {
    case 'income-asset-diagram':
      return <IncomeAssetDiagram />
    case 'passive-income-price-calculator':
      return <PassiveIncomePriceCalculator />
    case 'valuation-multiples-chart':
      return <ValuationMultiplesChart />
    case 'recurring-revenue-simulator':
      return <RecurringRevenueSimulator />
    case 'information-good-calculator':
      return <InformationGoodCalculator />
    case 'patent-term-timeline':
      return <PatentTermTimeline />
    case 'royalty-stream-calculator':
      return <RoyaltyStreamCalculator />
    case 'content-library-calculator':
      return <ContentLibraryCalculator />
    case 'build-or-work-calculator':
      return <BuildOrWorkCalculator />
    default:
      return null
  }
}
