import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { EvidenceLabel } from '@/content/articles/parse-article-markdown'
import { EvidenceTag } from './article-blocks'
import { BUSINESS_RESEARCH_FIGURE_NUMBERS } from './business-research-visual-ids'
import { cn } from '@/lib/utils'

/**
 * Native figures for "Business Research from First Principles".
 *
 * Every chart is drawn in CSS pixels at the width of its container (measured
 * with a ResizeObserver), so labels keep a readable size on phones instead of
 * shrinking with a fixed viewBox. Titles and captions live in the HTML
 * figcaption, never inside the drawing, so nothing can be clipped. Colours
 * come only from the shared design tokens (ink, line, accent, surface), so the
 * figures follow the light and dark themes like the rest of the article.
 *
 * All data are illustrative or simulated, as stated in each caption. The
 * numbers are the ones worked in the article text; the scripts that generated
 * the original values live in the private research project, not here.
 */

/* ------------------------------------------------------------------ shared */

function useContainerWidth(initial = 640) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(initial)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const measure = () => {
      const next = Math.round(node.getBoundingClientRect().width)
      if (next > 0) setWidth(next)
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return [ref, width] as const
}

function Figure({
  id,
  title,
  evidence,
  note,
  children,
}: {
  id: string
  title: string
  evidence: EvidenceLabel[]
  note: ReactNode
  children: ReactNode
}) {
  const number = BUSINESS_RESEARCH_FIGURE_NUMBERS[id]
  return (
    <figure className="article-figure my-12" aria-labelledby={`brfp-${id}-title`} data-figure-number={number}>
      <figcaption className="mb-5">
        <span className="label-mono text-accent">Figure {number}</span>
        <span id={`brfp-${id}-title`} className="mt-2 block font-serif text-lg leading-snug text-ink">
          {title}
        </span>
      </figcaption>
      {children}
      <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-t border-line pt-3 text-sm leading-relaxed text-ink-muted">
        <span className="flex flex-wrap gap-x-3 gap-y-1">
          {evidence.map((label) => (
            <EvidenceTag key={label} label={label} />
          ))}
        </span>
        <span className="min-w-0 flex-1 basis-64">{note}</span>
      </div>
    </figure>
  )
}

/** A chart canvas sized to its container. */
function ChartFrame({
  label,
  height,
  children,
}: {
  label: string
  height: (width: number) => number
  children: (width: number, height: number) => ReactNode
}) {
  const [ref, width] = useContainerWidth()
  const h = Math.round(height(width))
  return (
    <div ref={ref} className="w-full">
      <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={label} className="block max-w-full">
        {children(width, h)}
      </svg>
    </div>
  )
}

function linear(d0: number, d1: number, r0: number, r1: number) {
  return (v: number) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0)
}

const TICK = 'fill-ink-muted text-[12px]'
const AXIS_LABEL = 'fill-ink-muted text-[12px]'
const NOTE = 'fill-ink text-[13px]'
const KEY = 'fill-ink text-[14px] font-semibold'

function Legend({ items }: { items: { swatch: ReactNode; label: ReactNode }[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-muted">
      {items.map((item, index) => (
        <li key={index} className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-flex h-3 w-6 shrink-0 items-center justify-center">
            {item.swatch}
          </span>
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  )
}

const lineSwatch = (className: string, dash?: string) => (
  <svg width="24" height="10" aria-hidden="true">
    <line x1="1" y1="5" x2="23" y2="5" className={className} strokeWidth={2.5} strokeDasharray={dash} />
  </svg>
)
const boxSwatch = (className: string) => <span className={cn('block h-3 w-5 rounded-[2px]', className)} />

function fmtMoney(v: number) {
  return v >= 1000 ? `$${Math.round(v / 1000)}k` : `$${v}`
}

/* ------------------------------------------- Figure 1: triangulation (V4) */

const SOURCES = [
  {
    name: 'Survey or secondary statistic',
    fails: 'Fails through who answered and how the question was asked; a report citing a report loses its original method.',
  },
  {
    name: 'Customer interview',
    fails: 'Fails through what people say rather than do: compliments and hypothetical intent overstate real behaviour.',
  },
  {
    name: 'Behavioural trace',
    fails: 'Fails through ambiguity: one trace (a log, a receipt, foot traffic) fits several underlying behaviours.',
  },
]

const CLAIM_TYPES = [
  { name: 'Fact', detail: 'Directly observable; any competent observer with the same record would agree.' },
  { name: 'Assumption', detail: 'Taken as given so the analysis can proceed; flagged so its influence can be tested.' },
  { name: 'Hypothesis', detail: 'Not yet established; tested against a named rival, with a result that would favour the rival.' },
  { name: 'Judgment', detail: "A reasoned conclusion that carries someone's values and risk tolerance." },
]

function V4() {
  return (
    <Figure
      id="V4"
      title="Triangulation: independent sources that fail in different ways, converging on one finding"
      evidence={['SYNTHESIS']}
      note="Framework diagram built from Yin's case-study standard and the intelligence-analysis sources [B16] [B05] [B44]. Not fitted to any dataset."
    >
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div>
          <p className="label-mono mb-3 text-ink-muted">Three sources, three failure modes</p>
          <ol className="space-y-2">
            {SOURCES.map((source, index) => (
              <li key={source.name} className="rounded-sm border border-line-strong bg-paper px-4 py-3">
                <p className="text-[0.95rem] font-medium text-ink">
                  <span className="label-mono mr-2 text-accent">{String.fromCharCode(65 + index)}</span>
                  {source.name}
                </p>
                <p className="mt-1 text-sm leading-snug text-ink-muted">{source.fails}</p>
              </li>
            ))}
          </ol>
          <div aria-hidden="true" className="flex justify-center py-2">
            <svg width="120" height="28">
              <path d="M20 2 L60 22 M60 2 L60 22 M100 2 L60 22" className="stroke-line-strong" strokeWidth={1.5} fill="none" />
              <path d="M54 18 L60 26 L66 18" className="stroke-line-strong" strokeWidth={1.5} fill="none" />
            </svg>
          </div>
          <div className="rounded-sm border border-accent/50 bg-accent-soft px-4 py-3">
            <p className="label-mono text-accent">Candidate finding</p>
            <p className="mt-1 text-sm leading-snug text-ink">
              Triangulated only when A, B and C point to the same conclusion. Several sources that share one failure
              mode, however large, still count as one.
            </p>
          </div>
        </div>
        <div>
          <p className="label-mono mb-3 text-ink-muted">Before writing it down, label the claim</p>
          <dl className="divide-y divide-line rounded-sm border border-line-strong bg-paper">
            {CLAIM_TYPES.map((claim) => (
              <div key={claim.name} className="px-4 py-3">
                <dt className="text-[0.95rem] font-medium text-ink">{claim.name}</dt>
                <dd className="mt-1 text-sm leading-snug text-ink-muted">{claim.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Figure>
  )
}

/* --------------------------------------- Figure 2: normal distribution (V1) */

const MU = 100
const SIGMA = 15
const Z90 = 1.645
const LO = MU - Z90 * SIGMA // 75.325
const HI = MU + Z90 * SIGMA // 124.675

function V1() {
  return (
    <Figure
      id="V1"
      title="The same demand estimate as a range: a mean of 100,000 users with a stated spread"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Illustrative demand estimate, not an observed forecast: normal distribution with mean 100,000 monthly users and standard deviation 15,000. The shaded band holds the central 90% of probability, from 75,325 to 124,675 (mean ± 1.645 standard deviations)."
    >
      <ChartFrame
        label="Normal curve centred on 100 thousand users. The central 90 percent, from 75.3 to 124.7 thousand, is shaded."
        height={(w) => Math.min(380, Math.max(250, w * 0.52))}
      >
        {(w, h) => {
          const m = { l: 16, r: 16, t: 34, b: 50 }
          const x = linear(40, 160, m.l, w - m.r)
          const pdf = (v: number) => Math.exp(-0.5 * ((v - MU) / SIGMA) ** 2)
          const y = linear(0, 1, h - m.b, m.t)
          const pts: string[] = []
          const band: string[] = []
          for (let v = 40; v <= 160; v += 0.5) {
            pts.push(`${x(v).toFixed(1)},${y(pdf(v)).toFixed(1)}`)
            if (v >= LO && v <= HI) band.push(`${x(v).toFixed(1)},${y(pdf(v)).toFixed(1)}`)
          }
          const bandPath = `M${x(LO)},${y(0)} L${x(LO)},${y(pdf(LO))} L${band.join(' L')} L${x(HI)},${y(pdf(HI))} L${x(HI)},${y(0)} Z`
          const ticks = [40, 60, 80, 100, 120, 140, 160]
          const narrow = w < 480
          return (
            <>
              <path d={bandPath} className="fill-accent-soft" />
              <line x1={m.l} x2={w - m.r} y1={y(0)} y2={y(0)} className="stroke-line-strong" />
              {ticks.map((t) => (
                <g key={t}>
                  <line x1={x(t)} x2={x(t)} y1={y(0)} y2={y(0) + 5} className="stroke-line-strong" />
                  {narrow && (t === 60 || t === 140) ? null : (
                    <text x={x(t)} y={y(0) + 19} textAnchor={t === 40 ? 'start' : t === 160 ? 'end' : 'middle'} className={TICK}>
                      {t}
                    </text>
                  )}
                </g>
              ))}
              <text x={(m.l + w - m.r) / 2} y={h - 8} textAnchor="middle" className={AXIS_LABEL}>
                Monthly users (thousands)
              </text>
              <polyline points={pts.join(' ')} fill="none" className="stroke-ink" strokeWidth={2} />
              <line x1={x(MU)} x2={x(MU)} y1={y(0)} y2={y(1) - 4} className="stroke-accent" strokeWidth={1.5} strokeDasharray="5 4" />
              <text x={x(MU)} y={m.t - 12} textAnchor="middle" className={KEY}>
                Point estimate: 100
              </text>
              {[LO, HI].map((v) => (
                <line key={v} x1={x(v)} x2={x(v)} y1={y(0)} y2={y(pdf(v))} className="stroke-accent" strokeWidth={1.5} />
              ))}
              <text x={x(LO) - 6} y={y(pdf(LO)) - 8} textAnchor="end" className={NOTE}>
                75.3
              </text>
              <text x={x(HI) + 6} y={y(pdf(HI)) - 8} textAnchor="start" className={NOTE}>
                124.7
              </text>
              {/* The label must fit between the two interval lines, so it breaks onto two lines on phones. */}
              <text
                x={x(MU)}
                y={y(narrow ? 0.3 : 0.2)}
                textAnchor="middle"
                className="fill-accent stroke-accent-soft text-[13px] font-semibold"
                strokeWidth={6}
                style={{ paintOrder: 'stroke' }}
              >
                {narrow ? (
                  <>
                    <tspan x={x(MU)}>90% of the</tspan>
                    <tspan x={x(MU)} dy={16}>
                      probability
                    </tspan>
                  </>
                ) : (
                  '90% of the probability'
                )}
              </text>
            </>
          )
        }}
      </ChartFrame>
    </Figure>
  )
}

/* ------------------------------------- Figure 3: Bayes as frequencies (V2) */

type Lead = 'qualified-flagged' | 'qualified-missed' | 'unqualified-flagged' | 'unqualified-clear'

const LEADS: Lead[] = [
  ...Array<Lead>(8).fill('qualified-flagged'),
  ...Array<Lead>(2).fill('qualified-missed'),
  ...Array<Lead>(18).fill('unqualified-flagged'),
  ...Array<Lead>(72).fill('unqualified-clear'),
]

const LEAD_STYLE: Record<Lead, string> = {
  'qualified-flagged': 'bg-accent border-accent',
  'qualified-missed': 'bg-paper border-accent border-2',
  'unqualified-flagged': 'bg-ink-muted border-ink-muted',
  'unqualified-clear': 'bg-paper border-line-strong',
}

const LEAD_LEGEND: { lead: Lead; count: number; label: string }[] = [
  { lead: 'qualified-flagged', count: 8, label: 'qualified and flagged' },
  { lead: 'qualified-missed', count: 2, label: 'qualified but missed' },
  { lead: 'unqualified-flagged', count: 18, label: 'unqualified but flagged' },
  { lead: 'unqualified-clear', count: 72, label: 'unqualified and not flagged' },
]

function V2() {
  return (
    <Figure
      id="V2"
      title="Why an “80% accurate” screen still leaves most flagged leads unqualified"
      evidence={['FORMAL MODEL']}
      note="Illustrative screening example: 10% of leads are qualified; the questionnaire flags 80% of qualified leads and 20% of unqualified ones. Shown as 100 leads. Bayes' theorem gives the same answer: 0.08 ÷ 0.26 ≈ 0.31."
    >
      <div className="grid items-start gap-6 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
        <div
          role="img"
          aria-label="Grid of 100 leads: 8 qualified and flagged, 2 qualified but missed, 18 unqualified but flagged, 72 unqualified and not flagged."
          className="grid w-full max-w-[15rem] grid-cols-10 gap-[3px]"
        >
          {LEADS.map((lead, index) => (
            <span key={index} aria-hidden="true" className={cn('aspect-square rounded-[2px] border', LEAD_STYLE[lead])} />
          ))}
        </div>
        <div className="space-y-4 text-sm text-ink-muted">
          <ul className="space-y-2">
            {LEAD_LEGEND.map((item) => (
              <li key={item.lead} className="flex items-start gap-3">
                <span aria-hidden="true" className={cn('mt-1 h-3.5 w-3.5 shrink-0 rounded-[2px] border', LEAD_STYLE[item.lead])} />
                <span>
                  <strong className="font-semibold text-ink">{item.count}</strong> {item.label}
                </span>
              </li>
            ))}
          </ul>
          <div className="rounded-sm border border-line-strong bg-paper px-4 py-3">
            <p className="label-mono text-ink-muted">Among the 26 flagged leads</p>
            <p className="mt-2 font-serif text-2xl leading-tight text-ink">
              8 ÷ 26 ≈ <span className="text-accent">31%</span> qualified
            </p>
            <p className="mt-1 leading-snug">Up from a 10% base rate before screening, but far below 80%.</p>
          </div>
        </div>
      </div>
    </Figure>
  )
}

/* ---------------------------------- Figure 4: correlation vs causation (V3) */

/** 40 simulated months (spend $k, revenue $k): known causal slope 1.80 plus a seasonal confounder. */
const SPEND_REVENUE: [number, number][] = [
  [10.91, 115.59], [8.16, 114.1], [14.82, 120.96], [16.67, 135.03], [9.28, 123.0], [12.5, 130.24], [18.08, 144.47],
  [18.03, 136.63], [20.21, 140.35], [18.98, 128.53], [25.46, 136.85], [26.44, 136.36], [25.58, 113.78], [30.05, 127.67],
  [29.35, 123.39], [26.65, 116.98], [31.62, 130.26], [28.92, 142.47], [35.71, 139.92], [34.21, 156.76], [35.09, 142.26],
  [34.88, 157.54], [41.87, 178.21], [39.02, 179.39], [39.48, 182.64], [40.99, 185.81], [44.93, 181.94], [45.71, 179.19],
  [47.14, 187.98], [48.47, 177.01], [54.89, 174.76], [48.52, 159.73], [49.49, 159.33], [49.87, 168.78], [55.44, 174.94],
  [58.26, 185.02], [55.81, 173.88], [54.92, 180.5], [56.24, 191.18], [61.95, 199.04],
]
/** Ordinary least squares on the points above. */
const OLS = { intercept: 102.14, slope: 1.46 }
/** Generating model with the seasonal factor held at its average (1.0): 50 + 40 + 1.8 × spend. */
const TRUE_LINE = { intercept: 90, slope: 1.8 }

function V3() {
  return (
    <Figure
      id="V3"
      title="A strong correlation, a biased slope: the fitted line understates the effect built into the data"
      evidence={['FORMAL MODEL']}
      note="Simulated data, not observations: 40 months generated with a known causal effect of $1.80 of revenue per $1 of marketing spend, plus a seasonal factor that moves with the timing of spend. The naive regression ignores the season: r ≈ 0.87, fitted slope ≈ 1.46. The dashed line is the generating model with the season held at its average."
    >
      <ChartFrame
        label="Scatter of 40 simulated months of marketing spend against revenue, with a fitted line of slope 1.46 and the true causal line of slope 1.80."
        height={(w) => Math.min(420, Math.max(280, w * 0.62))}
      >
        {(w, h) => {
          const m = { l: 46, r: 14, t: 14, b: 46 }
          const x = linear(5, 65, m.l, w - m.r)
          const y = linear(100, 220, h - m.b, m.t)
          const xt = w < 480 ? [10, 30, 50] : [10, 20, 30, 40, 50, 60]
          const yt = [100, 140, 180, 220]
          const line = (l: { intercept: number; slope: number }, a: number, b: number) => ({
            x1: x(a),
            y1: y(l.intercept + l.slope * a),
            x2: x(b),
            y2: y(l.intercept + l.slope * b),
          })
          return (
            <>
              {yt.map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" />
                  <text x={m.l - 6} y={y(t) + 4} textAnchor="end" className={TICK}>
                    {t}
                  </text>
                </g>
              ))}
              <line x1={m.l} x2={w - m.r} y1={h - m.b} y2={h - m.b} className="stroke-line-strong" />
              {xt.map((t) => (
                <text key={t} x={x(t)} y={h - m.b + 18} textAnchor="middle" className={TICK}>
                  {t}
                </text>
              ))}
              <text x={(m.l + w - m.r) / 2} y={h - 6} textAnchor="middle" className={AXIS_LABEL}>
                Marketing spend ($ thousands per month)
              </text>
              <text transform={`translate(12 ${(m.t + h - m.b) / 2}) rotate(-90)`} textAnchor="middle" className={AXIS_LABEL}>
                Revenue ($k / month)
              </text>
              {SPEND_REVENUE.map(([sx, sy], index) => (
                <circle key={index} cx={x(sx)} cy={y(sy)} r={3.6} className="fill-ink-muted/70 stroke-paper" strokeWidth={1} />
              ))}
              <line {...line(TRUE_LINE, 7, 63)} className="stroke-ink" strokeWidth={2} strokeDasharray="6 5" />
              <line {...line(OLS, 7, 63)} className="stroke-accent" strokeWidth={2.5} />
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Naive fit: slope ≈ 1.46, r ≈ 0.87' },
          { swatch: lineSwatch('stroke-ink', '6 5'), label: 'True causal slope: 1.80' },
          {
            swatch: (
              <svg width="12" height="12" aria-hidden="true">
                <circle cx="6" cy="6" r="4" className="fill-ink-muted/70" />
              </svg>
            ),
            label: 'One simulated month',
          },
        ]}
      />
    </Figure>
  )
}

/* ------------------------------------------- Figure 5: break-even (V5) */

const PRICE = 50
const VAR_COST = 30
const FIXED = 200_000
const BE_UNITS = FIXED / (PRICE - VAR_COST) // 10,000

function V5() {
  return (
    <Figure
      id="V5"
      title="Break-even at 10,000 units: below it each sale shrinks the loss, above it each sale adds $20 of profit"
      evidence={['FORMAL MODEL']}
      note="Illustrative inputs: price $50 per unit, variable cost $30 per unit (contribution margin $20), fixed cost $200,000 per period. Break-even = 200,000 ÷ 20 = 10,000 units, or $500,000 of revenue."
    >
      <ChartFrame
        label="Revenue and total cost lines crossing at 10,000 units and 500,000 dollars, with the loss region to the left and the profit region to the right."
        height={(w) => Math.min(420, Math.max(290, w * 0.6))}
      >
        {(w, h) => {
          const m = { l: 52, r: 16, t: 16, b: 46 }
          const x = linear(0, 16_000, m.l, w - m.r)
          const y = linear(0, 800_000, h - m.b, m.t)
          const rev = (u: number) => PRICE * u
          const cost = (u: number) => FIXED + VAR_COST * u
          const xt = w < 480 ? [0, 8000, 16000] : [0, 4000, 8000, 12000, 16000]
          const yt = [0, 200_000, 400_000, 600_000, 800_000]
          const lossPath = `M${x(0)},${y(cost(0))} L${x(BE_UNITS)},${y(cost(BE_UNITS))} L${x(0)},${y(rev(0))} Z`
          const profitPath = `M${x(BE_UNITS)},${y(rev(BE_UNITS))} L${x(16000)},${y(rev(16000))} L${x(16000)},${y(cost(16000))} Z`
          const bx = x(BE_UNITS)
          const by = y(rev(BE_UNITS))
          // Annotation sits up and to the left of the point, inside the plot, joined by a leader line.
          const labelX = Math.max(m.l + 8, bx - (w < 480 ? 150 : 210))
          const labelY = m.t + 22
          return (
            <>
              {yt.map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-line-strong' : 'stroke-line'} />
                  <text x={m.l - 6} y={y(t) + 4} textAnchor="end" className={TICK}>
                    {fmtMoney(t)}
                  </text>
                </g>
              ))}
              {xt.map((t, index) => (
                <text
                  key={t}
                  x={x(t)}
                  y={h - m.b + 18}
                  textAnchor={index === xt.length - 1 ? 'end' : index === 0 ? 'start' : 'middle'}
                  className={TICK}
                >
                  {t.toLocaleString('en-US')}
                </text>
              ))}
              <text x={(m.l + w - m.r) / 2} y={h - 6} textAnchor="middle" className={AXIS_LABEL}>
                Units sold per period
              </text>
              <path d={lossPath} className="fill-ink-faint/25" />
              <path d={profitPath} className="fill-accent-soft" />
              <line x1={x(0)} x2={x(16000)} y1={y(FIXED)} y2={y(FIXED)} className="stroke-ink-faint" strokeDasharray="4 4" />
              <line x1={x(0)} y1={y(rev(0))} x2={x(16000)} y2={y(rev(16000))} className="stroke-ink" strokeWidth={2.5} />
              <line x1={x(0)} y1={y(cost(0))} x2={x(16000)} y2={y(cost(16000))} className="stroke-accent" strokeWidth={2.5} />
              <line x1={bx} x2={bx} y1={by} y2={y(0)} className="stroke-ink-faint" strokeDasharray="3 4" />
              <circle cx={bx} cy={by} r={5} className="fill-paper stroke-ink" strokeWidth={2} />
              <polyline points={`${bx - 6},${by - 6} ${labelX + 40},${labelY + 24}`} fill="none" className="stroke-ink-faint" />
              <text x={labelX} y={labelY} className={KEY}>
                Break-even
              </text>
              <text x={labelX} y={labelY + 17} className={NOTE}>
                10,000 units · $500k
              </text>
              {/* Region labels sit where each wedge is widest: Loss near the origin, below the
                  fixed-cost line; Profit at the right edge, between the two lines. Below 330px the
                  wedges are too thin for text, so the legend swatches carry the labels alone. */}
              {w >= 330 && (
                <>
              <text x={x(500)} y={y(140_000) + 4} textAnchor="start" className="fill-ink text-[12px] font-medium">
                Loss
              </text>
              <text
                x={x(15_800)}
                y={y((cost(15_000) + rev(15_000)) / 2) + 4}
                textAnchor="end"
                className="fill-accent text-[12px] font-semibold"
              >
                Profit
              </text>
                </>
              )}
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-ink'), label: 'Revenue = $50 × units' },
          { swatch: lineSwatch('stroke-accent'), label: 'Total cost = $200,000 + $30 × units' },
          { swatch: lineSwatch('stroke-ink-faint', '4 4'), label: 'Fixed cost $200,000' },
          { swatch: boxSwatch('bg-accent-soft'), label: 'Profit' },
          { swatch: boxSwatch('bg-ink-faint/25'), label: 'Loss' },
        ]}
      />
    </Figure>
  )
}

/* --------------------------------------- Figure 6: DCF sensitivity (V6) */

const DCF_BASE = 178.6
const DCF_ROWS = [
  { name: 'Discount rate (WACC)', low: { v: 155.6, label: '10%' }, high: { v: 209.3, label: '8%' } },
  { name: 'Terminal growth rate', low: { v: 160.9, label: '1%' }, high: { v: 202.2, label: '3%' } },
]

function V6() {
  return (
    <Figure
      id="V6"
      title="A one-point change in the discount rate or terminal growth moves the valuation by tens of millions"
      evidence={['FORMAL MODEL']}
      note="Illustrative five-year free-cash-flow forecast ($10M, $11M, $12M, $13M, $14M). Base case: WACC 9%, terminal growth 2%, enterprise value ≈ $178.6M. Each bar varies one assumption while the other stays at its base value."
    >
      <ChartFrame
        label="Tornado chart. Discount rate from 10 to 8 percent moves value from 155.6 to 209.3 million dollars; terminal growth from 1 to 3 percent moves it from 160.9 to 202.2 million; base 178.6 million."
        height={(w) => (w < 480 ? 236 : 210)}
      >
        {(w, h) => {
          const narrow = w < 480
          const m = { l: narrow ? 12 : 168, r: narrow ? 12 : 96, t: 36, b: 40 }
          const x = linear(narrow ? 130 : 145, narrow ? 235 : 215, m.l, w - m.r)
          const rowH = narrow ? 74 : 58
          const barH = 22
          const ticks = narrow ? [150, 180, 210] : [150, 160, 170, 180, 190, 200, 210]
          return (
            <>
              {ticks.map((t) => (
                <g key={t}>
                  <line x1={x(t)} x2={x(t)} y1={m.t} y2={h - m.b} className="stroke-line" />
                  <text x={x(t)} y={h - m.b + 18} textAnchor="middle" className={TICK}>
                    ${t}M
                  </text>
                </g>
              ))}
              <text x={(m.l + w - m.r) / 2} y={h - 4} textAnchor="middle" className={AXIS_LABEL}>
                Enterprise value
              </text>
              {DCF_ROWS.map((row, index) => {
                const top = m.t + 4 + index * rowH
                const barY = narrow ? top + 18 : top + 8
                return (
                  <g key={row.name}>
                    <text
                      x={narrow ? m.l : m.l - 14}
                      y={narrow ? top + 8 : barY + barH / 2 + 4}
                      textAnchor={narrow ? 'start' : 'end'}
                      className="fill-ink text-[13px] font-medium"
                    >
                      {row.name}
                    </text>
                    <rect x={x(row.low.v)} y={barY} width={x(DCF_BASE) - x(row.low.v)} height={barH} className="fill-ink-faint/45" />
                    <rect x={x(DCF_BASE)} y={barY} width={x(row.high.v) - x(DCF_BASE)} height={barH} className="fill-accent/70" />
                    <text x={x(row.low.v) - 5} y={barY + barH / 2 + 4} textAnchor="end" className={NOTE}>
                      ${row.low.v}M
                    </text>
                    <text x={x(row.high.v) + 5} y={barY + barH / 2 + 4} textAnchor="start" className={NOTE}>
                      ${row.high.v}M
                    </text>
                    <text x={x(row.low.v) + 5} y={barY + barH / 2 + 4} className="fill-ink text-[11px]">
                      {row.low.label}
                    </text>
                    <text x={x(row.high.v) - 5} y={barY + barH / 2 + 4} textAnchor="end" className="fill-ink text-[11px]">
                      {row.high.label}
                    </text>
                  </g>
                )
              })}
              <line x1={x(DCF_BASE)} x2={x(DCF_BASE)} y1={m.t - 6} y2={h - m.b} className="stroke-ink" strokeWidth={1.5} />
              <text x={x(DCF_BASE)} y={m.t - 14} textAnchor="middle" className={KEY}>
                Base ${DCF_BASE}M
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: boxSwatch('bg-ink-faint/45'), label: 'Assumption moved against value (WACC 10%, growth 1%)' },
          { swatch: boxSwatch('bg-accent/70'), label: 'Assumption moved in favour (WACC 8%, growth 3%)' },
        ]}
      />
    </Figure>
  )
}

/* ------------------------------------------ Figure 7: decision tree (V7) */

function TreeNode({
  kind,
  title,
  detail,
  value,
  emphasis,
  children,
}: {
  kind: 'decision' | 'chance' | 'outcome'
  title: ReactNode
  detail?: ReactNode
  value?: ReactNode
  emphasis?: 'good' | 'declined'
  children?: ReactNode
}) {
  return (
    <li className="relative pl-5 before:absolute before:top-0 before:left-0 before:h-full before:border-l before:border-line-strong after:absolute after:top-[1.15rem] after:left-0 after:w-4 after:border-t after:border-line-strong last:before:h-[1.15rem]">
      <div
        className={cn(
          'rounded-sm border px-3 py-2',
          kind === 'decision' && 'border-ink bg-paper',
          kind === 'chance' && 'border-line-strong bg-paper',
          kind === 'outcome' && 'border-line bg-surface',
          emphasis === 'good' && 'border-accent bg-accent-soft',
        )}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <span className="text-[0.92rem] font-medium text-ink">
            <span aria-hidden="true" className="mr-2 font-mono text-ink-faint">
              {kind === 'decision' ? '□' : kind === 'chance' ? '○' : '◇'}
            </span>
            {title}
          </span>
          {value ? (
            <span className={cn('font-mono text-[0.9rem] whitespace-nowrap', emphasis === 'declined' ? 'text-ink-muted line-through decoration-ink-faint' : 'text-ink')}>
              {value}
            </span>
          ) : null}
        </div>
        {detail ? <p className="mt-1 text-[0.82rem] leading-snug text-ink-muted">{detail}</p> : null}
      </div>
      {children ? <ul className="mt-2 ml-3 space-y-2">{children}</ul> : null}
    </li>
  )
}

function V7() {
  return (
    <Figure
      id="V7"
      title="Piloting first is worth more than launching now because it keeps the option to walk away"
      evidence={['FORMAL MODEL']}
      note="Illustrative probabilities and payoffs, in $ millions. □ decision, ○ chance event, ◇ outcome. After a failed pilot the firm compares scaling (expected −$1.35M) with walking away ($0) and walks away; the struck-through value is the branch it declines."
    >
      <div className="rounded-sm border border-line px-3 py-4 sm:px-5">
        <p className="label-mono mb-3 text-ink-muted">Decision: launch now, or pilot first?</p>
        <ul className="space-y-3">
          <TreeNode kind="chance" title="Launch now" value="EV $1.40M" detail="0.40 × 8 + 0.60 × (−3) = 1.40. Worst case: −$3M.">
            <TreeNode kind="outcome" title="Strong response (40%)" value="+$8M" />
            <TreeNode kind="outcome" title="Poor response (60%)" value="−$3M" />
          </TreeNode>
          <TreeNode
            kind="chance"
            title="Pilot first (costs $0.5M)"
            value="EV $1.85M"
            emphasis="good"
            detail="−0.5 + 0.50 × 4.70 + 0.50 × 0 = 1.85. Worst case: −$0.5M."
          >
            <TreeNode kind="decision" title="Pilot succeeds (50%): scale" value="$4.70M" detail="0.70 × 8 + 0.30 × (−3) = 4.70">
              <TreeNode kind="outcome" title="Strong response (70%)" value="+$8M" />
              <TreeNode kind="outcome" title="Poor response (30%)" value="−$3M" />
            </TreeNode>
            <TreeNode kind="decision" title="Pilot fails (50%): walk away" value="$0" detail="Scaling anyway would be worth 0.15 × 8 + 0.85 × (−3) = −1.35.">
              <TreeNode kind="outcome" title="Scale anyway (declined)" value="−$1.35M" emphasis="declined" />
            </TreeNode>
          </TreeNode>
        </ul>
      </div>
    </Figure>
  )
}

/* --------------------------------------- Figure 8: positioning map (V8) */

type Player = {
  key: string
  name: string
  role: string
  price: number
  diff: number
  share: number
  /** Label side, chosen so no label overlaps a bubble or another label. */
  side: 'right' | 'below' | 'above'
  entrant?: boolean
}

const PLAYERS: Player[] = [
  { key: 'A', name: 'Incumbent A', role: 'scale leader', price: 0.25, diff: 0.3, share: 42, side: 'below' },
  { key: 'C', name: 'Incumbent C', role: 'regional', price: 0.45, diff: 0.4, share: 12, side: 'right' },
  { key: 'B', name: 'Incumbent B', role: 'premium', price: 0.8, diff: 0.75, share: 18, side: 'below' },
  { key: 'E', name: 'Proposed entrant', role: 'no share yet', price: 0.55, diff: 0.7, share: 0, side: 'above', entrant: true },
]

function V8() {
  return (
    <Figure
      id="V8"
      title="The entrant's proposed spot: mid-high price and high differentiation, between the regional and premium incumbents"
      evidence={['SYNTHESIS']}
      note="Illustrative positioning for the market-entry case (Case 2): positions are analyst judgments on a 0 to 1 scale, not measurements. Bubble area shows illustrative market share (A 42%, B 18%, C 12%); the entrant has none yet. Open space on a map is not an advantage until a structural barrier protects it."
    >
      <ChartFrame
        label="Positioning map. Incumbent A: low price, low differentiation, largest share. Incumbent C: middle. Incumbent B: high price, high differentiation. Proposed entrant: mid-high price, high differentiation."
        height={(w) => Math.min(460, Math.max(330, w * 0.72))}
      >
        {(w, h) => {
          const m = { l: 30, r: 14, t: 14, b: 38 }
          const x = linear(0, 1, m.l, w - m.r)
          const y = linear(0, 1, h - m.b, m.t)
          const scale = Math.min(1, w / 640)
          const radius = (share: number) => Math.sqrt(share) * 4.2 * scale + 6
          return (
            <>
              <rect x={m.l} y={m.t} width={w - m.l - m.r} height={h - m.t - m.b} className="fill-none stroke-line-strong" />
              <line x1={x(0.5)} x2={x(0.5)} y1={m.t} y2={h - m.b} className="stroke-line" strokeDasharray="3 4" />
              <line x1={m.l} x2={w - m.r} y1={y(0.5)} y2={y(0.5)} className="stroke-line" strokeDasharray="3 4" />
              <text x={m.l} y={h - m.b + 16} className={TICK}>
                Lower price
              </text>
              <text x={w - m.r} y={h - m.b + 16} textAnchor="end" className={TICK}>
                Higher price
              </text>
              <text x={(m.l + w - m.r) / 2} y={h - 4} textAnchor="middle" className={AXIS_LABEL}>
                Relative price position
              </text>
              <text transform={`translate(${m.l - 10} ${(m.t + h - m.b) / 2}) rotate(-90)`} textAnchor="middle" className={AXIS_LABEL}>
                Differentiation (generic → unique)
              </text>
              {PLAYERS.map((p) => {
                const cx = x(p.price)
                const cy = y(p.diff)
                const r = p.entrant ? 9 : radius(p.share)
                const gap = 8
                const pos =
                  p.side === 'right'
                    ? { x: cx + r + gap, y: cy - 2, anchor: 'start' as const }
                    : p.side === 'below'
                      ? { x: cx, y: cy + r + 16, anchor: 'middle' as const }
                      : { x: cx, y: cy - r - 26, anchor: 'middle' as const }
                return (
                  <g key={p.key} data-player={p.key}>
                    {p.entrant ? (
                      <>
                        <circle cx={cx} cy={cy} r={r + 5} className="fill-none stroke-accent" strokeWidth={1.5} strokeDasharray="3 3" />
                        <path d={`M${cx} ${cy - r} L${cx + r} ${cy} L${cx} ${cy + r} L${cx - r} ${cy} Z`} className="fill-accent" />
                      </>
                    ) : (
                      <circle cx={cx} cy={cy} r={r} className="fill-ink-muted/80 stroke-paper" strokeWidth={1.5} />
                    )}
                    <text x={pos.x} y={pos.y} textAnchor={pos.anchor} className={p.entrant ? 'fill-accent text-[13px] font-semibold' : 'fill-ink text-[13px] font-medium'}>
                      {p.name}
                    </text>
                    <text x={pos.x} y={pos.y + 15} textAnchor={pos.anchor} className="fill-ink-muted text-[12px]">
                      {p.role}
                    </text>
                  </g>
                )
              })}
            </>
          )
        }}
      </ChartFrame>
    </Figure>
  )
}

/* ------------------------------------------------------------------ export */

const VISUALS: Record<string, () => React.ReactElement> = { V1, V2, V3, V4, V5, V6, V7, V8 }

export function BusinessResearchVisual({ id }: { id: string }) {
  const Component = VISUALS[id]
  return Component ? <Component /> : null
}
