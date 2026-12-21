import { useId, useMemo, useState, type ReactNode } from 'react'
import {
  bubblePath,
  collateralLoop,
  debtBalance,
  deleveraging,
  hazardSchedule,
  impliedGrowth,
  leakagePath,
  marginPosition,
  multipleReversionReturn,
  requiredBubbleGain,
  yearsOfGrowthNeeded,
} from '@/lib/borrowed-belief-math'
import graphData from '@/content/articles/data/borrowed-belief-graph-data.json'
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
  lineSwatch,
  linear,
  niceTicks,
  useContainerWidth,
} from './chart-kit'
import { BORROWED_BELIEF_FIGURE_NUMBERS as NUM } from './borrowed-belief-visual-ids'

/**
 * Native figures and calculators for "Borrowed Belief: The Mathematics of Bubbles, and Why the Debt
 * Outlives the Price". Every calculator number is computed live from src/lib/borrowed-belief-math.ts,
 * which is checked case by case against the private Python reference model (69-case parity fixture).
 * Static figures are drawn from graph-data.json (generated from the same Python model) except Figure 8,
 * whose four values are stated by the sources. Calculator defaults reproduce the article's worked examples;
 * all inputs other than the ones the article attributes to a source are ILLUSTRATIVE.
 */

/* ----------------------------------------------------------------------------- formatting */

const MINUS = '−'
const group = (s: string) => Number(s).toLocaleString('en-US', { minimumFractionDigits: s.includes('.') ? s.split('.')[1].length : 0 })

/** Number with thousands separators, d decimals, true minus sign, optional explicit plus. */
function num(v: number, d = 1, signed = false): string {
  if (!Number.isFinite(v)) return '—'
  const s = Math.abs(v).toFixed(d)
  const zero = Number(s) === 0
  return `${v < 0 && !zero ? MINUS : signed && !zero ? '+' : ''}${group(s)}`
}
/** Percentage of a decimal fraction, d decimals, true minus sign, optional explicit plus. */
function pc(v: number, d = 1, signed = false): string {
  if (!Number.isFinite(v)) return '—'
  const s = (Math.abs(v) * 100).toFixed(d)
  const zero = Number(s) === 0
  return `${v < 0 && !zero ? MINUS : signed && !zero ? '+' : ''}${group(s)}%`
}
const fmtPctField = (d: number) => (v: number) => pc(v, d)

/** Index level: thousands separators up to a million, then compact scientific notation (extreme slider settings). */
function levelText(v: number): string {
  if (!Number.isFinite(v)) return 'beyond range'
  if (Math.abs(v) < 1e6) return v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  const e = Math.floor(Math.log10(Math.abs(v)))
  return `${(v / 10 ** e).toFixed(2)} × 10^${e}`
}
function Level({ v }: { v: number }) {
  if (!Number.isFinite(v) || Math.abs(v) < 1e6) return <>{levelText(v)}</>
  const e = Math.floor(Math.log10(Math.abs(v)))
  return <>{(v / 10 ** e).toFixed(2)} × 10<sup>{e}</sup></>
}

/** Compact axis number: 1.2k, 3M. */
function compact(v: number): string {
  const a = Math.abs(v)
  const sign = v < 0 ? MINUS : ''
  if (a >= 1e9) return `${sign}${(a / 1e9).toFixed(1).replace(/\.0$/, '')}B`
  if (a >= 1e6) return `${sign}${(a / 1e6).toFixed(1).replace(/\.0$/, '')}M`
  if (a >= 1e4) return `${sign}${(a / 1e3).toFixed(0)}k`
  return `${sign}${Number(a.toFixed(a < 10 ? 1 : 0)).toLocaleString('en-US')}`
}
const roundStep = (v: number, step: number) => Number((Math.round(v / step) * step).toFixed(10))

/** Inline badge stating what kind of numbers a figure shows. */
function KindBadge({ children }: { children: ReactNode }) {
  return <p className="label-mono mb-4 inline-block rounded-sm border border-line-strong px-2 py-1 text-ink-muted">{children}</p>
}
const THEORETICAL = 'Theoretical model — illustrative inputs'
const IDENTITY = 'Identity — arithmetic, illustrative inputs'

function Toolbar({ children }: { children: ReactNode }) {
  return <div className="mb-5 flex flex-wrap items-center gap-3">{children}</div>
}

/** Plain-text equivalent of a chart for screen readers. */
function ChartSummary({ children }: { children: ReactNode }) {
  return <p className="sr-only">{children}</p>
}

/** A one-line explanation of a named state, shown with text (never colour alone). */
function StateNote({ children, testId, state }: { children: ReactNode; testId?: string; state?: string }) {
  return (
    <p role="status" data-testid={testId} data-state={state} className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-3 py-2 text-sm leading-snug text-ink">
      {children}
    </p>
  )
}

/* =========================================================== Figure 1: bubble anatomy (static) */

type LoopLabels = { nodes: [string, string, string, string]; arrows: [string, string, string, string]; title: string; down?: boolean }

function Loop({ labels, width }: { labels: LoopLabels; width: number }) {
  const uid = useId().replace(/:/g, '')
  const w = Math.max(240, width)
  const bw = Math.min(124, Math.round(w * 0.38))
  const bh = 40
  const cx = w / 2
  const ty = 16
  const my = ty + 100
  const by = my + 100
  const lx = bw / 2 + 2
  const rx = w - bw / 2 - 2
  const H = by + bh + 22
  // box centres: top, right, bottom, left
  const nodes = [
    { x: cx, y: ty + bh / 2, t: labels.nodes[0] },
    { x: rx, y: my, t: labels.nodes[1] },
    { x: cx, y: by + bh / 2, t: labels.nodes[2] },
    { x: lx, y: my, t: labels.nodes[3] },
  ]
  const paths = [
    { d: `M${cx + bw / 2} ${ty + bh / 2} L${rx} ${my - bh / 2 - 3}`, lx: (cx + bw / 2 + rx) / 2 + 4, ly: (ty + bh / 2 + my - bh / 2) / 2 - 8, a: 'start' },
    { d: `M${rx} ${my + bh / 2} L${cx + bw / 2 + 3} ${by + bh / 2}`, lx: (cx + bw / 2 + rx) / 2 + 4, ly: (my + bh / 2 + by + bh / 2) / 2 + 12, a: 'start' },
    { d: `M${cx - bw / 2} ${by + bh / 2} L${lx} ${my + bh / 2 + 3}`, lx: (cx - bw / 2 + lx) / 2 - 4, ly: (my + bh / 2 + by + bh / 2) / 2 + 12, a: 'end' },
    { d: `M${lx} ${my - bh / 2} L${cx - bw / 2 - 3} ${ty + bh / 2}`, lx: (cx - bw / 2 + lx) / 2 - 4, ly: (ty + bh / 2 + my - bh / 2) / 2 - 8, a: 'end' },
  ]
  return (
    <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} className="block max-w-full" aria-hidden="true">
      <defs>
        <marker id={`${uid}-arr`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="fill-ink" />
        </marker>
      </defs>
      {paths.map((p, i) => (
        <g key={i}>
          <path d={p.d} fill="none" className="stroke-ink" strokeWidth={1.75} strokeDasharray={labels.down ? '5 4' : undefined} markerEnd={`url(#${uid}-arr)`} />
          <text x={p.lx} y={p.ly} textAnchor={p.a as 'start' | 'end'} className={NOTE} fontStyle="italic">
            {labels.arrows[i]}
          </text>
        </g>
      ))}
      {nodes.map((n, i) => (
        <g key={i}>
          <rect x={n.x - bw / 2} y={n.y - bh / 2} width={bw} height={bh} rx={3} className={labels.down ? 'fill-surface stroke-line-strong' : 'fill-paper stroke-ink'} strokeWidth={1.5} />
          <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="middle" className={NOTE}>
            {n.t}
          </text>
        </g>
      ))}
    </svg>
  )
}

function BubbleAnatomyDiagram() {
  const [ref, width] = useContainerWidth()
  const wide = width >= 576
  const half = wide ? Math.floor((width - 24) / 2) : width
  const up: LoopLabels = { title: 'On the way up', nodes: ['Price', 'Collateral value', 'Credit', 'Buying'], arrows: ['raises', 'secures', 'finances', 'bids up'] }
  const down: LoopLabels = { title: 'On the way down', nodes: ['Price', 'Collateral value', 'Credit', 'Selling'], arrows: ['lowers', 'weakens', 'is called in', 'forces'], down: true }
  return (
    <Figure
      idPrefix="bb-anatomy"
      number={NUM['bubble-anatomy-diagram']}
      title="The thesis in one picture: the loop reverses, the debt does not"
      evidence={['CONCEPTUAL', 'SYNTHESIS']}
      note={<>Prices and collateral move together in both directions. The debt written at boom prices does not. A conceptual diagram of Parts II–V, with no numeric variables.</>}
    >
      <KindBadge>Conceptual diagram</KindBadge>
      <div ref={ref} role="img" aria-label="Two loops. Rising prices raise collateral, which supports more credit and more buying. Falling prices reverse the loop, but the debt taken on during the boom stays at its face value." className="w-full">
        <div className={wide ? 'grid grid-cols-2 gap-6' : 'grid grid-cols-1 gap-8'}>
          <div>
            <p className="label-mono mb-2 text-ink-muted">{up.title}</p>
            <Loop labels={up} width={half} />
          </div>
          <div>
            <p className="label-mono mb-2 text-ink-muted">{down.title}</p>
            <Loop labels={down} width={half} />
            <div className="mt-3 rounded-sm border-[3px] border-ink bg-paper px-4 py-3 text-center" data-testid="debt-box">
              <p className="font-serif text-lg text-ink">Debt (face value)</p>
              <p className="text-sm text-ink-muted">contracts do not reprice</p>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}

/* =========================================================== Figure 2: implied growth (I1) */

const I1_DEFAULTS = { m0: 85, mT: 14.5, r: 0.1, gh: 0.25, b: 0.3, show: 'off', n: 10, g: 0.05 }

function ImpliedGrowthCalculator() {
  const [s, setS] = useState(I1_DEFAULTS)
  const set = (k: keyof typeof I1_DEFAULTS) => (v: number | string) => setS((o) => ({ ...o, [k]: v }))
  const imp = impliedGrowth(s.m0, s.b, s.r)
  const yrs = yearsOfGrowthNeeded(s.m0, s.mT, s.gh, s.r)
  const rev = multipleReversionReturn(s.m0, s.mT, s.g, s.n)
  const curve = useMemo(() => {
    const pts: [number, number][] = []
    let clipped = false
    for (let k = 0; k <= 160; k++) {
      const g = -0.2 + k * 0.005
      const y = yearsOfGrowthNeeded(s.m0, s.mT, g, s.r)
      if (y.value !== null && y.value <= 60) pts.push([g, y.value])
      else if (y.value !== null) clipped = true
    }
    return { pts, clipped }
  }, [s.m0, s.mT, s.r])
  const yearsText = yrs.state === 'OK' ? `${(yrs.value as number).toFixed(1)} years` : yrs.state === 'NEVER' ? 'Never' : '0 years'
  const yearsSub =
    yrs.state === 'NEVER'
      ? 'Never: growth does not outrun discounting, so no finite run of growth justifies the multiple.'
      : yrs.state === 'ALREADY_JUSTIFIED'
        ? 'Already justified. This multiple needs no growth premium.'
        : 'Years at the super-growth rate before the multiple is earned back at the required return.'
  const aria =
    yrs.state === 'OK'
      ? `At ${s.m0.toFixed(1)} times earnings and ${pc(s.gh, 1)} growth the price is justified after ${(yrs.value as number).toFixed(1)} years`
      : yrs.state === 'NEVER'
        ? `At ${s.m0.toFixed(1)} times earnings and ${pc(s.gh, 1)} growth, which does not exceed the required return of ${pc(s.r, 1)}, the price is never justified`
        : `At ${s.m0.toFixed(1)} times earnings the multiple is at or below the normal ${s.mT.toFixed(1)}, so it is already justified`
  return (
    <Figure
      idPrefix="bb-implied"
      number={NUM['implied-growth-calculator']}
      kind="Interactive"
      title="What does this price believe?"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note={
        <>
          Equation 1: g = r − b/(P/E₁). Equation 2: n = ln(m₀/m<sub>T</sub>) / ln((1+g<sub>h</sub>)/(1+r)). Equation 3: P<sub>n</sub>/P₀ = (1+g)<sup>n</sup> m<sub>T</sub>/m₀. The source multiples
          (Mahar) do not say whether they use past or forecast earnings, while Equation 1 needs forecast earnings, so results are approximate. Trailing multiples look highest just after earnings fall
          (31× trailing against about 19× forecast in June 2003). 14.5 is an index average used as a stand-in for “ordinary”. Constant required return; no payouts during super-growth; a single terminal multiple.
          Not a valuation of any real company. Time Warner’s 85× is the source-stated multiple (Mahar); every other input is illustrative.
        </>
      }
    >
      <KindBadge>{IDENTITY}</KindBadge>
      <Toolbar>
        <Toggle
          label="Reversion panel"
          value={s.show}
          onChange={set('show')}
          options={[
            { value: 'off', label: 'Hide reversion' },
            { value: 'on', label: 'Show reversion' },
          ]}
        />
        <ResetButton onClick={() => setS(I1_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Price/earnings multiple today, m₀" value={s.m0} min={1} max={200} step={0.5} onChange={set('m0')} format={(v) => `${v.toFixed(1)} times earnings`} unit="×" />
        <SliderField label="Required return, r" value={s.r} min={0.01} max={0.2} step={0.005} onChange={set('r')} format={fmtPctField(1)} inputScale={100} unit="%" />
        <SliderField label="Payout ratio, b" value={s.b} min={0} max={1} step={0.05} onChange={set('b')} format={fmtPctField(0)} inputScale={100} unit="%" />
        <SliderField label="Super-growth rate, g_h" value={s.gh} min={-0.2} max={0.6} step={0.005} onChange={set('gh')} format={fmtPctField(1)} inputScale={100} unit="%" />
        <SliderField label={'“Normal” terminal multiple, m_T'} value={s.mT} min={5} max={40} step={0.5} onChange={set('mT')} format={(v) => `${v.toFixed(1)} times earnings`} unit="×" />
        {s.show === 'on' ? (
          <>
            <SliderField label="Reversion horizon, n" value={s.n} min={0} max={30} step={1} onChange={set('n')} format={(v) => `${v} years`} unit="years" />
            <SliderField label="Earnings growth during reversion, g" value={s.g} min={-0.2} max={0.6} step={0.005} onChange={set('g')} format={fmtPctField(1)} inputScale={100} unit="%" />
          </>
        ) : null}
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat
          label="Implied permanent growth g"
          value={<span data-testid="i1-implied" data-state={imp.state}>{pc(imp.value, 2)}</span>}
          sub={imp.state === 'NO_PAYOUT_ANCHOR' ? 'No payout: the formula has no dividend anchor, so g is simply r.' : 'The growth forever that this multiple needs at the required return.'}
        />
        <Stat label="Earnings yield 1/m₀" value={pc(imp.earnings_yield, 2)} sub="Forward earnings divided by price." />
        <Stat
          label="Years of super-growth needed"
          value={<span data-testid="i1-years" data-state={yrs.state}>{yearsText}</span>}
          sub={yearsSub}
          emphasis
        />
        {s.show === 'on' ? (
          <>
            <Stat
              label="Price change if the multiple reverts"
              value={<span data-testid="i1-rev-total">{pc(rev.total, 1, true)}</span>}
              sub={`From ${s.m0.toFixed(1)}× to ${s.mT.toFixed(1)}× over ${s.n} years with earnings growing ${pc(s.g, 1)} a year; dividends ignored.`}
            />
            <Stat
              label="Annualised"
              value={<span data-testid="i1-rev-ann" data-state={rev.state}>{rev.annualised === null ? 'No horizon' : pc(rev.annualised, 2, true)}</span>}
              sub={rev.annualised === null ? 'With a horizon of zero years there is no annual rate.' : 'Per year, compounded.'}
            />
          </>
        ) : null}
      </StatGrid>
      <ChartSummary>
        {aria}. {imp.state === 'NO_PAYOUT_ANCHOR' ? 'No payout, so the implied growth equals the required return. ' : `Implied permanent growth is ${pc(imp.value, 2)}. `}
        Growth rates at or below the required return of {pc(s.r, 1)} never justify the multiple.
      </ChartSummary>
      <ChartFrame label={aria} height={(w) => Math.max(220, Math.round(w >= 576 ? w * 0.5 : w * 0.75))}>
        {(w, h) => {
          const m = { l: 40, r: 14, t: 18, b: 40 }
          const x = linear(-0.2, 0.6, m.l, w - m.r)
          const y = linear(0, 60, h - m.b, m.t)
          const xr = x(Math.min(0.6, Math.max(-0.2, s.r)))
          const path = curve.pts.map(([g, n]) => `${x(g).toFixed(1)},${y(n).toFixed(1)}`).join(' ')
          const dotInRange = yrs.value !== null && yrs.value <= 60
          return (
            <>
              {[0, 10, 20, 30, 40, 50, 60].map((t) => (
                <g key={`y${t}`}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {t}
                  </text>
                </g>
              ))}
              {niceTicks(-0.2, 0.6, w < 480 ? 3 : 4).map((t) => (
                <text key={`x${t}`} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {pc(t, 0)}
                </text>
              ))}
              {yrs.state !== 'ALREADY_JUSTIFIED' ? <rect x={m.l} y={m.t} width={Math.max(0, xr - m.l)} height={h - m.b - m.t} className="fill-surface" /> : null}
              {yrs.state !== 'ALREADY_JUSTIFIED' && xr - m.l >= 44 ? (
                <text x={(m.l + xr) / 2} y={m.t + 14} textAnchor="middle" className={NOTE}>
                  Never
                </text>
              ) : null}
              {yrs.state !== 'ALREADY_JUSTIFIED' ? <line x1={xr} x2={xr} y1={m.t} y2={h - m.b} className="stroke-line-strong" strokeDasharray="5 4" strokeWidth={1.5} /> : null}
              {curve.pts.length > 1 ? <polyline points={path} fill="none" className="stroke-accent" strokeWidth={2.5} /> : null}
              {curve.clipped ? (
                <text x={Math.min(w - m.r, xr + 8)} y={m.t + 12} className={NOTE}>
                  ↑ more than 60 years
                </text>
              ) : null}
              <line x1={x(s.gh)} x2={x(s.gh)} y1={m.t} y2={h - m.b} className="stroke-ink" strokeDasharray="4 3" strokeWidth={1.25} />
              {dotInRange ? <circle cx={x(s.gh)} cy={y(yrs.value as number)} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} /> : null}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                super-growth rate g_h (per year)
              </text>
              <text x={m.l} y={11} className={AXIS_LABEL}>
                years of growth needed
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Years of growth needed at each growth rate' },
          { swatch: lineSwatch('stroke-ink', '4 3'), label: 'Current growth rate' },
          { swatch: boxSwatch('bg-surface border border-line'), label: 'Never: growth does not outrun discounting (dashed line: g_h = r)' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 3: margin ladder (static) */

const LADDER = graphData.margin_ladder as unknown as Record<string, [number, number][]>
const CALL_DROPS = graphData.margin_call_drops as Record<string, number>
const LADDER_MU: Record<string, number> = { '0.1': 0.05, '0.25': 0.15, '0.5': 0.25 }

function MarginLadderDiagram() {
  const keys = ['0.1', '0.25', '0.5']
  const label = 'Three lines falling from left to right. The 10 percent margin line crosses zero at a 10 percent price fall, the 25 percent line at 25 percent, the 50 percent line at 50 percent.'
  return (
    <Figure
      idPrefix="bb-ladder"
      number={NUM['margin-ladder-diagram']}
      title="The margin ladder: equity cushion against a fall in the share price"
      evidence={['FORMAL MODEL']}
      note={<>With 10 percent down, a 5 percent fall brings a margin call and a 10 percent fall erases the stake. Maintenance levels (5%, 15%, 25%) are illustrative; no interest is charged here.</>}
    >
      <KindBadge>{THEORETICAL}</KindBadge>
      <ChartFrame label={label} height={(w) => (w < 480 ? 280 : 340)}>
        {(w, h) => {
          const m = { l: 48, r: 16, t: 16, b: 42 }
          const x = linear(0, 0.6, m.l, w - m.r)
          const y = linear(-1, 0.6, h - m.b, m.t)
          const dash = ['', '6 3', '2 3']
          return (
            <>
              <rect x={m.l} y={y(0)} width={w - m.l - m.r} height={h - m.b - y(0)} className="fill-surface" />
              <text x={w - m.r - 4} y={h - m.b - 6} textAnchor="end" className={NOTE}>
                loan exceeds shares
              </text>
              {[-1, -0.5, 0, 0.5].map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-ink' : 'stroke-line'} strokeWidth={t === 0 ? 1.75 : 1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {pc(t, 0)}
                  </text>
                </g>
              ))}
              {[0, 0.2, 0.4, 0.6].map((t) => (
                <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {pc(t, 0)}
                </text>
              ))}
              {keys.map((k, i) => (
                <polyline key={k} points={LADDER[k].map(([d, e]) => `${x(d).toFixed(1)},${y(e).toFixed(1)}`).join(' ')} fill="none" className={i === 0 ? 'stroke-accent' : i === 1 ? 'stroke-ink' : 'stroke-ink-muted'} strokeWidth={2.25} strokeDasharray={dash[i]} />
              ))}
              {keys.map((k, i) => {
                const cd = CALL_DROPS[k]
                const mu = LADDER_MU[k]
                const mm = Number(k)
                return (
                  <g key={`p${k}`}>
                    <circle cx={x(cd)} cy={y(mu)} r={4.5} className="fill-paper stroke-ink" strokeWidth={2} />
                    <text x={x(cd) + 8} y={y(mu) - (i === 0 ? 8 : 6)} className={NOTE}>
                      {`call at ${MINUS}${(cd * 100).toFixed(1)}%`}
                    </text>
                    <path d={`M${x(mm) - 4} ${y(0) - 4} l8 8 m0 -8 l-8 8`} className="stroke-ink" strokeWidth={2} fill="none" />
                  </g>
                )
              })}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                fall in share price
              </text>
              <text x={m.l} y={11} className={AXIS_LABEL}>
                owner’s equity as % of position value
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: '10% down (call at 5% maintenance)' },
          { swatch: lineSwatch('stroke-ink', '6 3'), label: '25% down (call at 15%)' },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: '50% down (call at 25%)' },
        ]}
      />
      <ChartSummary>
        Margin call points: 10 percent down is called after a 5.3 percent fall, 25 percent down after 11.8 percent, 50 percent down after 33.3 percent. The stakes are erased at falls of 10, 25 and 50 percent.
      </ChartSummary>
    </Figure>
  )
}

/* =========================================================== Figure 4: margin leverage (I2) */

const I2_DEFAULTS = { m: 0.1, mu: 0.05, i: 0.12, months: 3, x: -0.1 }

const POSITION_VIEW = {
  SAFE: { word: 'SAFE', text: 'Equity is above the maintenance level.' },
  MARGIN_CALL: { word: 'MARGIN CALL', text: 'Equity is at or below the maintenance level: the broker demands cash or sells.' },
  EQUITY_EXHAUSTED: { word: 'CASH EXHAUSTED', text: 'Cash exhausted — debt still owed after the shares are sold.' },
} as const

function MarginLeverageCalculator() {
  const [s, setS] = useState(I2_DEFAULTS)
  const set = (k: keyof typeof I2_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const t = s.months / 12
  const r = marginPosition(s.m, s.mu, s.i, t, s.x)
  const view = POSITION_VIEW[r.position_state]
  const callText =
    r.state === 'NO_LOAN' ? { v: 'None', sub: 'No loan — no forced sale.' } : r.state === 'CALL_AT_PURCHASE' ? { v: 'At purchase', sub: 'Called at purchase: the cash is already at or below the maintenance level.' } : { v: pc(r.call_drop as number, 2), sub: 'Fall in the share price at which the broker calls (equality triggers).' }
  const wipeText = r.wipeout_drop === null ? { v: 'None', sub: 'No loan — no forced sale.' } : { v: pc(r.wipeout_drop, 1), sub: 'Fall that erases the cash put up (before interest).' }
  const aria = `Return on cash against price change from ${MINUS}50% to +50%. With ${pc(s.m, 0)} cash down and a price change of ${pc(s.x, 0, true)}, the return on cash is ${pc(r.roe, 1, true)}. Status: ${view.word.toLowerCase()}.`
  return (
    <Figure
      idPrefix="bb-margin"
      number={NUM['margin-leverage-calculator']}
      kind="Interactive"
      title="Ten percent down: what a margin loan does to gains and losses"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note={
        <>
          Equation 4: return on cash = (x − L·i·t)/m with loan L = 1 − m. Equation 5: a call comes when equity/value ≤ μ, that is when the price falls to L/(1 − μ). Simple interest; no commissions or taxes. The maintenance level μ is
          illustrative (the sources do not state 1929 maintenance rules). The 10% cash requirement and the 12% and 20% call-money rates are source-stated (Thomas and Morgan-Witts).
        </>
      }
    >
      <KindBadge>{IDENTITY}</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I2_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Cash put up (margin), m" value={s.m} min={0.05} max={1} step={0.01} onChange={set('m')} format={fmtPctField(0)} inputScale={100} unit="% of price" />
        <SliderField label="Maintenance level, μ" value={s.mu} min={0} max={0.5} step={0.01} onChange={set('mu')} format={fmtPctField(0)} inputScale={100} unit="% of value" />
        <SliderField label="Loan interest rate, i" value={s.i} min={0} max={0.3} step={0.005} onChange={set('i')} format={fmtPctField(1)} inputScale={100} unit="%/yr" />
        <SliderField label="Holding period, t" value={s.months} min={0} max={24} step={1} onChange={set('months')} format={(v) => `${v} months`} unit="months" />
        <SliderField label="Price change over the period, x" value={s.x} min={-0.9} max={1} step={0.01} onChange={set('x')} format={(v) => pc(v, 0, true)} inputScale={100} unit="%" />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Leverage" value={`${r.leverage.toFixed(1)}×`} sub="Position size divided by the cash put up." />
        <Stat label="Interest cost" value={pc(r.interest, 2)} sub="Of the purchase price, simple interest on the loan." />
        <Stat label="Break-even rise" value={pc(r.breakeven_rise, 2, true)} sub="Price rise needed just to pay the interest." />
        <Stat label="Return on cash" value={<span data-testid="i2-roe">{pc(r.roe, 1, true)}</span>} sub="Price change less interest, divided by the cash put up." emphasis />
        <Stat label="Fall that triggers a call" value={<span data-testid="i2-call" data-state={r.state}>{callText.v}</span>} sub={callText.sub} />
        <Stat label="Fall that wipes out the cash" value={wipeText.v} sub={wipeText.sub} />
        {r.loss_beyond_cash > 1e-12 ? <Stat label="Debt owed beyond the cash" value={<span data-testid="i2-beyond">{pc(r.loss_beyond_cash, 2)}</span>} sub="Of the purchase price, still owed after the cash is gone." /> : null}
        <Stat label="Position status" value={<span data-testid="i2-status" data-position={r.position_state} className="text-lg">{view.word}</span>} sub={view.text} emphasis={r.position_state !== 'SAFE'} />
      </StatGrid>
      {r.state === 'CALL_AT_PURCHASE' ? <StateNote testId="i2-state" state={r.state}>Called at purchase: the cash is already at or below the maintenance level.</StateNote> : null}
      {r.state === 'NO_LOAN' ? <StateNote testId="i2-state" state={r.state}>No loan — no forced sale. With 100% cash down the position moves one for one with the price.</StateNote> : null}
      <ChartSummary>{aria}</ChartSummary>
      <ChartFrame label={aria} height={(w) => Math.max(240, Math.round(w >= 576 ? w * 0.5 : w * 0.8))}>
        {(w, h) => {
          const mg = { l: 48, r: 14, t: 16, b: 40 }
          const x = linear(-0.5, 0.5, mg.l, w - mg.r)
          const y = linear(-3, 3, h - mg.b, mg.t)
          const interest = r.interest
          const xlo = Math.max(-0.5, -3 * s.m + interest)
          const xhi = Math.min(0.5, 3 * s.m + interest)
          const roeAt = (v: number) => (v - interest) / s.m
          const clippedLo = -3 * s.m + interest > -0.5
          const clippedHi = 3 * s.m + interest < 0.5
          const callX = r.call_drop === null ? null : -r.call_drop
          const wipeX = r.wipeout_drop === null ? null : -r.wipeout_drop
          const xIn = s.x >= -0.5 && s.x <= 0.5
          const roeCl = Math.max(-3, Math.min(3, r.roe))
          return (
            <>
              {wipeX !== null && wipeX > -0.5 ? <rect x={x(-0.5)} y={mg.t} width={x(wipeX) - x(-0.5)} height={h - mg.b - mg.t} className="fill-surface" /> : null}
              {[-3, -2, -1, 0, 1, 2, 3].map((tk) => (
                <g key={tk}>
                  <line x1={mg.l} x2={w - mg.r} y1={y(tk)} y2={y(tk)} className={tk === 0 ? 'stroke-ink' : 'stroke-line'} strokeWidth={tk === 0 ? 1.5 : 1} />
                  <text x={mg.l - 6} y={y(tk)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {pc(tk, 0)}
                  </text>
                </g>
              ))}
              {niceTicks(-0.5, 0.5, w < 480 ? 2 : 4).map((tk) => (
                <text key={tk} x={x(tk)} y={h - mg.b + 16} textAnchor="middle" className={TICK}>
                  {pc(tk, 0)}
                </text>
              ))}
              <line x1={x(-0.5)} y1={y(-0.5)} x2={x(0.5)} y2={y(0.5)} className="stroke-ink-faint" strokeDasharray="4 3" strokeWidth={1.5} />
              {xhi > xlo ? <line x1={x(xlo)} y1={y(roeAt(xlo))} x2={x(xhi)} y2={y(roeAt(xhi))} className="stroke-accent" strokeWidth={2.5} /> : null}
              {clippedHi ? <path d={`M${x(xhi)} ${mg.t - 1} l-5 8 h10 z`} className="fill-accent" /> : null}
              {clippedLo ? <path d={`M${x(xlo)} ${h - mg.b + 1} l-5 -8 h10 z`} className="fill-accent" /> : null}
              {callX !== null && callX >= -0.5 ? <line x1={x(callX)} x2={x(callX)} y1={mg.t} y2={h - mg.b} className="stroke-ink" strokeDasharray="4 3" strokeWidth={1.25} /> : null}
              {wipeX !== null && wipeX >= -0.5 ? <line x1={x(wipeX)} x2={x(wipeX)} y1={mg.t} y2={h - mg.b} className="stroke-ink" strokeWidth={1.5} /> : null}
              {xIn ? <circle cx={x(s.x)} cy={y(roeCl)} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} /> : null}
              <text x={w - mg.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                price change x
              </text>
              <text x={mg.l} y={11} className={AXIS_LABEL}>
                return on cash (clipped at ±300%)
              </text>
              {wipeX !== null && wipeX - -0.5 > 0.12 ? (
                <text x={x(-0.5) + 6} y={mg.t + 16} className={NOTE}>
                  losses exceed cash
                </text>
              ) : null}
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Return on cash at the chosen margin' },
          { swatch: lineSwatch('stroke-ink-faint', '4 3'), label: 'No loan (100% cash)' },
          { swatch: lineSwatch('stroke-ink', '4 3'), label: 'Margin-call fall' },
          { swatch: lineSwatch('stroke-ink'), label: 'Cash-wipe-out fall (shaded: losses exceed cash)' },
        ]}
      />
      {s.x < -0.5 || s.x > 0.5 ? <p className="mt-2 text-sm text-ink-muted">The chosen price change ({pc(s.x, 0, true)}) lies outside the plotted range of ±50%; the figures above still apply.</p> : null}
    </Figure>
  )
}

/* =========================================================== Figure 5: crash hazard fan (static) */

const FAN = graphData.hazard_fan as { hazards: number[]; no_crash_price: number[]; survival: number[]; expected_price: number[]; gains: number[] }

/** Log-scale ticks from niceTicks on log10 values, deduplicated after rounding. */
function logTicks(lo: number, hi: number, target = 4): { v: number; label: string }[] {
  const seen = new Set<string>()
  return niceTicks(Math.log10(lo), Math.log10(hi), target)
    .map((t) => 10 ** t)
    .map((v) => ({ v, label: String(Math.round(v)) }))
    .filter((t) => (seen.has(t.label) ? false : (seen.add(t.label), true)))
}

/** Three illustrative crash branches (deterministic: months ⌊n/4⌋, ⌊n/2⌋, ⌊3n/4⌋). A crash during the month lands at P(1 − κ), then grows at r. */
function crashBranches(path: number[], n: number, kappa: number, r: number): [number, number][][] {
  return [Math.floor(n / 4), Math.floor(n / 2), Math.floor((3 * n) / 4)]
    .filter((j) => j >= 0 && j < n)
    .map((j) => {
      const pts: [number, number][] = [[j, path[j]]]
      let p = path[j] * (1 - kappa)
      for (let t = j + 1; t <= n; t++) {
        pts.push([t, p])
        p *= 1 + r
      }
      return pts
    })
}

function CrashHazardFan() {
  const n = FAN.hazards.length
  const branches = crashBranches(FAN.no_crash_price, n, 0.3, 0)
  const surv = FAN.survival[n]
  const label = `A curve rising slowly then steeply from 100 to about ${FAN.no_crash_price[n].toFixed(0)} over ${n} months, a flat dashed line at 100, and three branches that drop by 30 percent.`
  return (
    <Figure
      idPrefix="bb-fan"
      number={NUM['crash-hazard-fan']}
      title="The survivors’ path and the expected path"
      evidence={['FORMAL MODEL']}
      note={<>If no crash comes, the price must rise ever faster to pay for the growing risk. Averaged over all outcomes, the expected price never moves. Crash size 30%, starting hazard 1% a month growing 15% a month, safe rate 0; illustrative inputs. Branches drop at months 6, 12 and 18.</>}
    >
      <KindBadge>{THEORETICAL}</KindBadge>
      <ChartFrame label={label} height={(w) => (w < 480 ? 300 : 360)}>
        {(w, h) => {
          const m = { l: 44, r: 76, t: 18, b: 38 }
          const x = linear(0, n, m.l, w - m.r)
          const y = linear(Math.log10(60), Math.log10(200), h - m.b, m.t)
          const bx = w - 52
          const sy = linear(0, 1, h - m.b, m.t)
          return (
            <>
              {logTicks(60, 200, 4).map((tk) => (
                <g key={tk.label}>
                  <line x1={m.l} x2={w - m.r} y1={y(Math.log10(tk.v))} y2={y(Math.log10(tk.v))} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(Math.log10(tk.v))} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {tk.label}
                  </text>
                </g>
              ))}
              {[0, 6, 12, 18, 24].map((tk) => (
                <text key={tk} x={x(tk)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {tk}
                </text>
              ))}
              {branches.map((b, i) => (
                <polyline key={i} points={b.map(([t, v]) => `${x(t).toFixed(1)},${y(Math.log10(v)).toFixed(1)}`).join(' ')} fill="none" className="stroke-ink-faint" strokeWidth={1.5} />
              ))}
              <line x1={x(0)} x2={x(n)} y1={y(2)} y2={y(2)} className="stroke-ink" strokeDasharray="6 4" strokeWidth={1.75} />
              <polyline points={FAN.no_crash_price.map((v, t) => `${x(t).toFixed(1)},${y(Math.log10(v)).toFixed(1)}`).join(' ')} fill="none" className="stroke-accent" strokeWidth={2.75} />
              <text x={x(n)} y={y(Math.log10(FAN.no_crash_price[n])) - 8} textAnchor="end" className={NOTE}>
                {FAN.no_crash_price[n].toFixed(1)}
              </text>
              <text x={m.l + 6} y={y(2) - 6} className={NOTE}>
                expected 100
              </text>
              <rect x={bx} y={m.t} width={28} height={h - m.b - m.t} className="fill-paper stroke-line-strong" />
              <rect x={bx} y={sy(surv)} width={28} height={h - m.b - sy(surv)} className="fill-accent" />
              <text x={bx + 14} y={sy(surv) - 6} textAnchor="middle" className={NOTE}>
                {pc(surv, 1)}
              </text>
              <text x={bx + 14} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                survive
              </text>
              <text x={(m.l + w - m.r) / 2} y={h - 4} textAnchor="middle" className={AXIS_LABEL}>
                month
              </text>
              <text x={m.l} y={11} className={AXIS_LABEL}>
                index (log scale)
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'No-crash path (the survivors’ price)' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Expected price over all outcomes' },
          { swatch: lineSwatch('stroke-ink-faint'), label: 'Illustrative crash branches (30% fall, then flat)' },
        ]}
      />
      <ChartSummary>The no-crash price reaches {FAN.no_crash_price[n].toFixed(1)} after {n} months; the expected price stays at 100; the probability that no crash has happened by month {n} is {pc(surv, 1)}.</ChartSummary>
    </Figure>
  )
}

/* =========================================================== Figure 6: crash hazard explorer (I3) */

const I3_DEFAULTS = { kappa: 0.3, h0: 0.01, a: 0.15, r: 0, n: 24 }

function CrashHazardExplorer() {
  const [s, setS] = useState(I3_DEFAULTS)
  const set = (k: keyof typeof I3_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const { sched, bp, branches } = useMemo(() => {
    const sc = hazardSchedule(s.h0, s.a, s.n)
    const b = bubblePath(100, s.kappa, sc.hazards, s.r)
    return { sched: sc, bp: b, branches: crashBranches(b.no_crash_price, s.n, s.kappa, s.r) }
  }, [s.kappa, s.h0, s.a, s.r, s.n])
  const first = bp.gains[0]
  const approx = requiredBubbleGain(s.h0, s.kappa, s.r).approx
  const last = bp.gains[s.n - 1]
  const lastH = sched.hazards[s.n - 1]
  const price = bp.no_crash_price[s.n]
  const surv = bp.survival[s.n]
  const expected = bp.expected_price[s.n]
  let capMonth: number | null = null
  for (let t = 0; t < s.n; t++) if (s.h0 * (1 + s.a) ** t > 0.95) { capMonth = t + 1; break }
  const noRisk = s.h0 === 0
  const aria = `Two stacked charts over ${s.n} months. The no-crash price rises from 100 to ${levelText(price)} while the expected price stays at ${levelText(expected)} and the probability of no crash falls to ${pc(surv, 1)}.`
  return (
    <Figure
      idPrefix="bb-hazard"
      number={NUM['crash-hazard-explorer']}
      kind="Interactive"
      title="Paid to hold a bubble: crash risk and the required rise"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Equation 6: (1 − h)(1 + g) + h(1 − κ) = 1 + r, so g = (r + hκ)/(1 − h); Sornette’s approximation is g ≈ r + κh. The hazard is h<sub>t</sub> = min(95%, h₀(1 + a)<sup>t</sup>); the no-crash price follows P<sub>t+1</sub> = P<sub>t</sub>(1 + g<sub>t</sub>),
          and the expected price stays at 100(1 + r)<sup>t</sup>. Risk-neutral identical investors, a fixed crash size and an invented hazard schedule: this illustrates the Blanchard and Johansen–Ledoit–Sornette logic. It does not detect or date real bubbles.
        </>
      }
    >
      <KindBadge>{THEORETICAL}</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I3_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Crash size, κ" value={s.kappa} min={0} max={0.9} step={0.01} onChange={set('kappa')} format={fmtPctField(0)} inputScale={100} unit="% of price" />
        <SliderField label="Starting hazard, h₀" value={s.h0} min={0} max={0.1} step={0.001} onChange={set('h0')} format={fmtPctField(1)} inputScale={100} unit="%/month" />
        <SliderField label="Hazard growth, a" value={s.a} min={0} max={0.3} step={0.005} onChange={set('a')} format={fmtPctField(1)} inputScale={100} unit="%/month" />
        <SliderField label="Safe rate, r" value={s.r} min={0} max={0.01} step={0.0005} onChange={set('r')} format={fmtPctField(2)} inputScale={100} unit="%/month" />
        <SliderField label="Horizon, n" value={s.n} min={6} max={60} step={1} onChange={set('n')} format={(v) => `${v} months`} unit="months" />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="First-month required gain" value={<span data-testid="i3-first">{pc(first, 2)}</span>} sub={`Sornette approximation r + κh: ${pc(approx, 2)}`} />
        <Stat label="Last-month required gain" value={<span data-testid="i3-last">{pc(last, 2)}</span>} sub="Gain the survivors need in the final month." />
        <Stat label="Last-month hazard" value={<span data-testid="i3-lasth">{pc(lastH, 1)}</span>} sub="Chance of a crash in the final month." />
        <Stat label="No-crash price at the horizon" value={<span data-testid="i3-price"><Level v={price} /></span>} sub="Index level if no crash has happened (start 100)." emphasis />
        <Stat label="Probability of no crash" value={<span data-testid="i3-surv">{pc(surv, 1)}</span>} sub="Chance that the bubble has survived to the horizon." />
        <Stat label="Expected price" value={<span data-testid="i3-expected"><Level v={expected} /></span>} sub={`Always 100(1 + r)^n = ${(100 * (1 + s.r) ** s.n).toFixed(1)}: the risk offsets the rise.`} />
      </StatGrid>
      {noRisk ? <StateNote testId="i3-state" state="NO_RISK">No crash risk: no bubble premium. Gains equal the safe rate and survival is 100%.</StateNote> : null}
      {!noRisk && s.kappa === 0 ? <StateNote testId="i3-state" state="NO_LOSS">Crashes cost nothing, so the required gain equals the safe rate.</StateNote> : null}
      {capMonth !== null ? <StateNote testId="i3-cap" state="CAPPED">Hazard capped at 95%/month from month {capMonth}.</StateNote> : null}
      <ChartSummary>{aria}</ChartSummary>
      <ChartFrame label={aria} height={(w) => (w < 480 ? 380 : 440)}>
        {(w, h) => {
          const m = { l: 46, r: 46, t: 18, b: 38 }
          const gap = 26
          const topH = Math.round((h - m.t - m.b - gap) * 0.62)
          const botTop = m.t + topH + gap
          const botBot = h - m.b
          const x = linear(0, s.n, m.l, w - m.r)
          const all = [...bp.no_crash_price, ...bp.expected_price, ...branches.flat().map(([, v]) => v)]
          const lo = Math.min(...all) * 0.92
          const hi = Math.max(...all) * 1.08
          const y = linear(Math.log10(lo), Math.log10(hi), m.t + topH, m.t)
          const sy = linear(0, 1, botBot, botTop)
          const hmax = Math.max(0.05, ...sched.hazards)
          const hy = linear(0, hmax, botBot, botTop)
          const area = `M${x(0)},${sy(0)} ` + bp.survival.map((v, t) => `L${x(t).toFixed(1)},${sy(v).toFixed(1)}`).join(' ') + ` L${x(s.n)},${sy(0)} Z`
          return (
            <>
              {logTicks(lo, hi, 4).map((tk) => (
                <g key={tk.label}>
                  <line x1={m.l} x2={w - m.r} y1={y(Math.log10(tk.v))} y2={y(Math.log10(tk.v))} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(Math.log10(tk.v))} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {tk.label}
                  </text>
                </g>
              ))}
              {branches.map((b, i) => (
                <polyline key={i} points={b.map(([t, v]) => `${x(t).toFixed(1)},${y(Math.log10(v)).toFixed(1)}`).join(' ')} fill="none" className="stroke-ink-faint" strokeWidth={1.25} />
              ))}
              <polyline points={bp.expected_price.map((v, t) => `${x(t).toFixed(1)},${y(Math.log10(v)).toFixed(1)}`).join(' ')} fill="none" className="stroke-ink" strokeDasharray="6 4" strokeWidth={1.75} />
              <polyline points={bp.no_crash_price.map((v, t) => `${x(t).toFixed(1)},${y(Math.log10(v)).toFixed(1)}`).join(' ')} fill="none" className="stroke-accent" strokeWidth={2.5} />
              <text x={m.l} y={11} className={AXIS_LABEL}>
                index (log scale)
              </text>
              {[0, 0.5, 1].map((tk) => (
                <g key={`s${tk}`}>
                  <line x1={m.l} x2={w - m.r} y1={sy(tk)} y2={sy(tk)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={sy(tk)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {pc(tk, 0)}
                  </text>
                </g>
              ))}
              <path d={area} className="fill-accent-soft stroke-ink-muted" strokeWidth={1.25} />
              <polyline points={sched.hazards.map((v, t) => `${x(t + 1 > s.n ? s.n : t + 1).toFixed(1)},${hy(v).toFixed(1)}`).join(' ')} fill="none" className="stroke-accent" strokeWidth={2} strokeDasharray="2 3" />
              {niceTicks(0, hmax, 2).map((tk) => (
                <text key={`h${tk}`} x={w - m.r + 6} y={hy(tk)} dominantBaseline="middle" className={TICK}>
                  {pc(tk, 0)}
                </text>
              ))}
              <text x={m.l} y={botTop - 8} className={AXIS_LABEL}>
                probability of no crash (area) · hazard per month (dotted, right axis)
              </text>
              {niceTicks(0, s.n, w < 480 ? 3 : 6).map((tk) => (
                <text key={`x${tk}`} x={x(tk)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {tk}
                </text>
              ))}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                month
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'No-crash price path' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Expected price' },
          { swatch: lineSwatch('stroke-ink-faint'), label: 'Three illustrative crash branches (months ⌊n/4⌋, ⌊n/2⌋, ⌊3n/4⌋)' },
          { swatch: boxSwatch('bg-accent-soft border border-ink-faint'), label: 'Probability that no crash has happened' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 7: collateral loop (I4) */

const I4_DEFAULTS = { S: 100, lam: 0.6, beta: 0.5, phi: 1.5 }
const LOOP_ROUNDS = 15

function CollateralLoopSimulator() {
  const [s, setS] = useState(I4_DEFAULTS)
  const set = (k: keyof typeof I4_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const c = collateralLoop(s.S, s.lam, s.beta, s.phi, LOOP_ROUNDS)
  const direction = s.S > 0 ? 'Boom' : s.S < 0 ? 'Bust' : 'No shock'
  const bars = c.partial_sums.map((p, k) => (k === 0 ? p : p - c.partial_sums[k - 1]))
  const explosive = c.state === 'EXPLOSIVE'
  const aria = explosive
    ? `Bars of the value change in each of ${LOOP_ROUNDS} rounds with a rising cumulative line. The feedback ratio is ${c.rho.toFixed(2)}, at least 1, so there is no finite total.`
    : `Bars of the value change in each of ${LOOP_ROUNDS} rounds shrinking geometrically, with a cumulative line approaching the total of ${num(c.total_value_change as number, 1, true)}. Feedback ratio ${c.rho.toFixed(2)}.`
  return (
    <Figure
      idPrefix="bb-loop"
      number={NUM['collateral-loop-simulator']}
      kind="Interactive"
      title="Effect acting upon cause: the credit–collateral loop"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note={
        <>
          Equation 7: ΔV<sub>k+1</sub> = ρ ΔV<sub>k</sub> with ρ = λβφ and ΔV₀ = φS; for ρ &lt; 1 the total is φS/(1 − ρ) and the credit created is λ times that. The parameters are purely illustrative, not estimated, and held constant (in reality they
          move with the cycle). The model is symmetric; real price impact is larger on the way down.
        </>
      }
    >
      <KindBadge>{THEORETICAL}</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I4_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Initial net purchase, S" value={s.S} min={-500} max={500} step={10} onChange={set('S')} format={(v) => `${num(v, 0, true)} units`} unit="units" />
        <SliderField label="Loan-to-value, λ" value={s.lam} min={0} max={1} step={0.01} onChange={set('lam')} format={fmtPctField(0)} inputScale={100} unit="%" />
        <SliderField label="Share of new credit spent on the asset, β" value={s.beta} min={0} max={1} step={0.01} onChange={set('beta')} format={fmtPctField(0)} inputScale={100} unit="%" />
        <SliderField label="Price impact, φ" value={s.phi} min={0} max={3} step={0.05} onChange={set('phi')} format={(v) => `${v.toFixed(2)} times`} unit="×" />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Feedback ratio ρ" value={<span data-testid="i4-rho">{c.rho.toFixed(2)}</span>} sub="Each round is ρ times the last." />
        <Stat
          label="Multiplier 1/(1 − ρ)"
          value={<span data-testid="i4-mult" data-state={c.state}>{explosive ? 'Explosive' : `${(c.multiplier as number).toFixed(2)}×`}</span>}
          sub={explosive ? 'No finite total: each round is at least as large as the last.' : 'Total change relative to the first round.'}
          emphasis
        />
        <Stat label="Total value change" value={<span data-testid="i4-total">{explosive ? 'No finite total' : num(c.total_value_change as number, 1, true)}</span>} sub={s.phi === 0 ? 'Purchases do not move the price.' : 'In units of collateral value.'} />
        <Stat label={s.S < 0 ? 'Credit destroyed' : 'Credit created'} value={<span data-testid="i4-credit">{explosive ? 'No finite total' : num(c.credit_created as number, 1, true)}</span>} sub="Loan-to-value times the total value change." />
        <Stat label="Direction" value={<span data-testid="i4-direction">{direction}</span>} sub={s.S === 0 ? 'With no initial purchase there is nothing to amplify.' : s.S > 0 ? 'A net purchase starts the loop upward.' : 'A net sale starts the loop downward (forced repayment).'} />
      </StatGrid>
      {explosive ? <StateNote testId="i4-state" state="EXPLOSIVE">No finite total: each round is at least as large as the last (ρ ≥ 1). The cumulative line below keeps rising; only the first {LOOP_ROUNDS} rounds are shown.</StateNote> : null}
      {!explosive && s.phi === 0 ? <StateNote testId="i4-state" state="NO_IMPACT">Purchases do not move the price, so the total value change is zero.</StateNote> : null}
      <ChartSummary>{aria}</ChartSummary>
      <ChartFrame label={aria} height={(w) => (w < 480 ? 260 : 300)}>
        {(w, h) => {
          const m = { l: 52, r: 14, t: 18, b: 40 }
          const vals = [...bars, ...c.partial_sums, 0, ...(explosive ? [] : [c.total_value_change as number])]
          let lo = Math.min(...vals)
          let hi = Math.max(...vals)
          if (hi - lo < 1e-9) { lo -= 1; hi += 1 }
          const pad = (hi - lo) * 0.06
          const y = linear(lo - (lo < 0 ? pad : 0), hi + pad, h - m.b, m.t)
          const bw = (w - m.l - m.r) / LOOP_ROUNDS
          const xc = (k: number) => m.l + bw * (k + 0.5)
          return (
            <>
              {niceTicks(lo, hi, 4).map((tk) => (
                <g key={tk}>
                  <line x1={m.l} x2={w - m.r} y1={y(tk)} y2={y(tk)} className={tk === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                  <text x={m.l - 6} y={y(tk)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {compact(tk)}
                  </text>
                </g>
              ))}
              {bars.map((v, k) => (
                <rect key={k} x={xc(k) - bw * 0.35} width={bw * 0.7} y={Math.min(y(0), y(v))} height={Math.abs(y(v) - y(0))} className={v < 0 ? 'fill-ink-muted' : 'fill-accent'} opacity={0.9} />
              ))}
              {!explosive ? <line x1={m.l} x2={w - m.r} y1={y(c.total_value_change as number)} y2={y(c.total_value_change as number)} className="stroke-ink" strokeDasharray="5 4" strokeWidth={1.25} /> : null}
              <polyline points={c.partial_sums.map((v, k) => `${xc(k).toFixed(1)},${y(v).toFixed(1)}`).join(' ')} fill="none" className="stroke-ink" strokeWidth={2} />
              {[0, 4, 9, 14].map((k) => (
                <text key={k} x={xc(k)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {k}
                </text>
              ))}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                round k
              </text>
              <text x={m.l} y={11} className={AXIS_LABEL}>
                value change (units)
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: boxSwatch('bg-accent'), label: 'Value change in each round' },
          { swatch: lineSwatch('stroke-ink'), label: 'Cumulative change' },
          ...(explosive ? [] : [{ swatch: lineSwatch('stroke-ink', '5 4'), label: 'Finite total φS/(1 − ρ)' }]),
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 8: peak to the recorded low (static, source data) */

type SourceRow = { label: string; fall: number; peak?: number; trough?: number }
const SOURCE = graphData.peak_to_trough_SOURCE_DATA as SourceRow[]
const F8_ROWS = [
  { i: 0, measure: 'Dow Jones Industrial Average', period: 'September 1929 peak to July 1932 low', source: 'Grant; Thomas and Morgan-Witts', recover: 'peak ÷ low' },
  { i: 1, measure: 'Nasdaq Composite', period: 'March 2000 peak to end-2002 (the source’s end point, not the trough)', source: 'Mahar', recover: 'peak ÷ end-2002 level' },
  { i: 2, measure: 'Japan commercial real estate, six largest cities', period: '1990 peak to 2004', source: 'Koo', recover: '' },
  { i: 3, measure: 'Japan golf-club memberships', period: 'peak to 2003', source: 'Koo', recover: '' },
]

function PeakToTroughChart() {
  const alt = `Declines recorded by the sources: ${F8_ROWS.map((r) => `${r.measure}, ${r.period}: ${pc(-SOURCE[r.i].fall, r.i < 2 ? 1 : 0)}`).join('; ')}.`
  return (
    <Figure
      idPrefix="bb-peak"
      number={NUM['peak-to-trough-chart']}
      title="Peak to the source-recorded low or end point"
      evidence={['EMPIRICAL']}
      note={<>Four different measures and periods, as stated by the sources; not comparable as a single series. The Nasdaq bar runs to end-2002, the level the source gives, which is not the trough. Recovery multiples are peak ÷ low (or end-point level) for the two indices only.</>}
    >
      <KindBadge>Source data — four different measures</KindBadge>
      <div role="img" aria-label={alt} className="grid gap-6">
        {F8_ROWS.map((r) => {
          const d = SOURCE[r.i]
          const mult = d.peak && d.trough ? d.peak / d.trough : null
          return (
            <div key={r.i} data-testid={`f8-row-${r.i}`}>
              <p className="text-sm leading-snug text-ink">
                <span className="font-semibold">{r.measure}</span>
                <span className="text-ink-muted">
                  {' '}
                  — {r.period} · {r.source}
                </span>
              </p>
              <div className="mt-2 flex items-center gap-3">
                <svg viewBox="0 0 100 22" preserveAspectRatio="none" className="h-[22px] min-w-0 flex-1" aria-hidden="true">
                  <rect x={0} y={0} width={100} height={22} className="fill-surface" />
                  <rect x={0} y={0} width={d.fall * 100} height={22} className="fill-accent" />
                </svg>
                <span className="label-mono w-16 shrink-0 text-right text-ink">{pc(-d.fall, r.i < 2 ? 1 : 0)}</span>
              </div>
              {mult ? <p className="mt-1 text-xs leading-snug text-ink-muted">Rise needed to recover: ×{mult.toFixed(1)} ({r.recover}).</p> : null}
            </div>
          )
        })}
        <div className="flex items-center gap-3 text-xs text-ink-muted" aria-hidden="true">
          <span className="flex min-w-0 flex-1 justify-between">
            <span>0%</span>
            <span>{MINUS}50%</span>
            <span>{MINUS}100%</span>
          </span>
          <span className="w-16 shrink-0" />
        </div>
      </div>
    </Figure>
  )
}

/* =========================================================== Figure 9: balance-sheet asymmetry (static) */

function BalanceSheetAsymmetryDiagram() {
  const before = { a: 1000, d: 600, e: 400 }
  const r = deleveraging(1000, 600, 0.87, 60, 0.5, 0.02)
  const after = { a: r.new_assets, d: 600, e: r.new_equity }
  const label = `Before: assets ${before.a.toLocaleString('en-US')} equal debt ${before.d} plus equity ${before.e}. After an 87 percent fall: assets ${after.a.toFixed(0)}, debt still ${after.d}, equity minus ${Math.abs(after.e).toFixed(0)}.`
  return (
    <Figure
      idPrefix="bb-sheet"
      number={NUM['balance-sheet-asymmetry-diagram']}
      title="Assets = debt + equity, before and after an 87 percent fall"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note={<>Equity absorbs the whole fall. The debt is unchanged. Illustrative firm (assets 1,000, debt 600); the 87 percent fall is Koo’s commercial-property figure. Balance-sheet insolvency is not the same as a shortage of cash.</>}
    >
      <KindBadge>{IDENTITY}</KindBadge>
      <ChartFrame label={label} height={(w) => (w < 480 ? 340 : 380)}>
        {(w, h) => {
          const m = { l: 12, r: 12, t: 30, b: 58 }
          const y = linear(-820, 1060, h - m.b, m.t)
          const colW = Math.min(88, (w - m.l - m.r) / 5)
          const gapIn = colW * 0.35
          const groupW = colW * 2 + gapIn
          const gapG = (w - m.l - m.r - groupW * 2) / 1
          const gx = [m.l + (gapG > 0 ? 0 : 0), m.l + groupW + Math.max(gapG, 8)]
          const stackCol = (x0: number, d: number, e: number, key: string) => {
            const dTop = y(d)
            const dh = y(0) - dTop
            return (
              <g key={key}>
                <rect x={x0} y={dTop} width={colW} height={dh} className="fill-ink-muted" />
                <text x={x0 + colW / 2} y={dTop + dh / 2} textAnchor="middle" dominantBaseline="middle" className="fill-paper text-[12px]">
                  Debt {d}
                </text>
                {e >= 0 ? (
                  <>
                    <rect x={x0} y={y(d + e)} width={colW} height={y(d) - y(d + e)} className="fill-accent-soft stroke-accent" strokeWidth={1.5} />
                    <text x={x0 + colW / 2} y={(y(d) + y(d + e)) / 2} textAnchor="middle" dominantBaseline="middle" className={NOTE}>
                      Equity {e}
                    </text>
                  </>
                ) : (
                  <>
                    <rect x={x0} y={y(0)} width={colW} height={y(e) - y(0)} className="fill-accent" />
                    {[`${MINUS}${Math.abs(e).toFixed(0)}:`, 'owes more', 'than it owns'].map((line, li) => (
                      <text key={li} x={Math.min(w - 46, x0 + colW / 2)} y={y(e) + 16 + li * 16} textAnchor="middle" className={NOTE}>
                        {line}
                      </text>
                    ))}
                  </>
                )}
              </g>
            )
          }
          const assetCol = (x0: number, a: number, key: string) => {
            const top = y(a)
            const hh = y(0) - top
            return (
              <g key={key}>
                <rect x={x0} y={top} width={colW} height={hh} className="fill-paper stroke-ink" strokeWidth={2} />
                <text x={x0 + colW / 2} y={hh >= 30 ? top + hh / 2 : top - 8} textAnchor="middle" dominantBaseline={hh >= 30 ? 'middle' : 'auto'} className={NOTE}>
                  Assets {Math.round(a).toLocaleString('en-US')}
                </text>
              </g>
            )
          }
          return (
            <>
              <line x1={m.l} x2={w - m.r} y1={y(0)} y2={y(0)} className="stroke-ink" strokeWidth={1.5} />
              {[before, after].map((st, gi) => {
                const x0 = gx[gi]
                return (
                  <g key={gi}>
                    {assetCol(x0, st.a, `a${gi}`)}
                    {stackCol(x0 + colW + gapIn, st.d, st.e, `s${gi}`)}
                    <text x={x0 + colW / 2} y={h - m.b + 18} textAnchor="middle" className={TICK}>
                      assets
                    </text>
                    <text x={x0 + colW + gapIn + colW / 2} y={h - m.b + 18} textAnchor="middle" className={TICK}>
                      debt + equity
                    </text>
                    <text x={x0 + groupW / 2} y={h - 12} textAnchor="middle" className={KEYTXT}>
                      {gi === 0 ? 'Before' : 'After an 87% fall'}
                    </text>
                  </g>
                )
              })}
            </>
          )
        }}
      </ChartFrame>
      <ChartSummary>{label}</ChartSummary>
    </Figure>
  )
}
const KEYTXT = 'fill-ink text-[13px] font-semibold'

/* =========================================================== Figure 10: deleveraging clock (I5) */

const I5_DEFAULTS = { A: 1000, D: 600, d: 0.87, C: 60, theta: 0.5, i: 0.02 }

function DeleveragingClock() {
  const [s, setS] = useState(I5_DEFAULTS)
  const set = (k: keyof typeof I5_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const r = deleveraging(s.A, s.D, s.d, s.C, s.theta, s.i)
  const floor = s.i * s.D
  const yearsText = r.state === 'OK' ? `${(r.years as number).toFixed(1)} years` : r.state === 'WITHIN_TARGET' ? '0 years' : 'Never'
  const yearsSub =
    r.state === 'NEVER'
      ? s.C === 0
        ? 'Never: no cash flow is devoted to repayment.'
        : 'Never: cash flow does not exceed the interest, so the debt never falls to the target.'
      : r.state === 'WITHIN_TARGET'
        ? 'Within target: the debt is already at or below the target ratio.'
        : 'Years of constant repayment until debt reaches the target.'
  const solvText =
    r.solvency === 'INSOLVENT' ? 'INSOLVENT: debts exceed assets (balance-sheet insolvency, not necessarily illiquidity).' : r.solvency === 'ZERO_EQUITY' ? 'ZERO EQUITY: assets exactly equal debts.' : 'SOLVENT: assets exceed debts.'
  const xmax = r.state === 'OK' ? Math.min(60, Math.max((r.years as number) * 1.2, 5)) : r.state === 'NEVER' ? 20 : 5
  const curve = useMemo(() => {
    const pts: [number, number][] = []
    for (let k = 0; k <= 120; k++) {
      const t = (xmax * k) / 120
      pts.push([t, Math.max(0, debtBalance(s.D, s.C, s.i, t))])
    }
    return pts
  }, [s.D, s.C, s.i, xmax])
  const aria =
    r.state === 'OK'
      ? `Debt against years: debt of ${num(s.D, 0)} falls to the target of ${num(r.target_debt, 1)} after ${(r.years as number).toFixed(1)} years. Assets after the fall are ${num(r.new_assets, 1)}.`
      : r.state === 'NEVER'
        ? `Debt against years: debt of ${num(s.D, 0)} never reaches the target of ${num(r.target_debt, 1)} because the cash flow does not exceed the interest.`
        : `Debt of ${num(s.D, 0)} is already at or below the target of ${num(r.target_debt, 1)}.`
  return (
    <Figure
      idPrefix="bb-clock"
      number={NUM['deleveraging-clock']}
      kind="Interactive"
      title="The deleveraging clock: the debt outlives the price"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note={
        <>
          Equation 8: A′ = A(1 − d); E′ = A′ − D; D* = θA′; D<sub>t</sub> = D(1 + i)<sup>t</sup> − C((1 + i)<sup>t</sup> − 1)/i; t* = ln((C/i − D*)/(C/i − D))/ln(1 + i), or (D − D*)/C when i = 0. Constant cash flow and rate, no recovery in asset prices and no new borrowing.
          Balance-sheet insolvency is not illiquidity. The 87% is Koo’s commercial-property figure; the firm is illustrative.
        </>
      }
    >
      <KindBadge>{IDENTITY}</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I5_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Assets before the fall, A" value={s.A} min={100} max={5000} step={10} onChange={set('A')} format={(v) => `${num(v, 0)} units`} unit="units" />
        <SliderField label="Debt, D" value={s.D} min={0} max={5000} step={10} onChange={set('D')} format={(v) => `${num(v, 0)} units`} unit="units" />
        <SliderField label="Asset-price fall, d" value={s.d} min={0} max={1} step={0.01} onChange={set('d')} format={fmtPctField(0)} inputScale={100} unit="%" />
        <SliderField label="Cash flow for repayment, C" value={s.C} min={0} max={500} step={5} onChange={set('C')} format={(v) => `${num(v, 0)} units per year`} unit="units/yr" />
        <SliderField label="Target debt / assets, θ" value={s.theta} min={0} max={1} step={0.05} onChange={set('theta')} format={fmtPctField(0)} inputScale={100} unit="%" />
        <SliderField label="Interest rate, i" value={s.i} min={0} max={0.15} step={0.005} onChange={set('i')} format={fmtPctField(1)} inputScale={100} unit="%/yr" />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Assets after the fall" value={<span data-testid="i5-assets">{num(r.new_assets, 1)}</span>} sub="A × (1 − d)." />
        <Stat label="Equity after the fall" value={<span data-testid="i5-equity" data-solvency={r.solvency}>{num(r.new_equity, 1)}</span>} sub={solvText} emphasis={r.solvency !== 'SOLVENT'} />
        <Stat label="Target debt" value={<span data-testid="i5-target">{num(r.target_debt, 1)}</span>} sub="θ × assets after the fall." />
        <Stat label="Years to target" value={<span data-testid="i5-years" data-state={r.state}>{yearsText}</span>} sub={yearsSub} emphasis />
        <Stat label="Interest floor iD" value={<span data-testid="i5-floor">{num(floor, 1)}</span>} sub={`Cash flow must exceed ${num(floor, 1)} per year for the debt to fall.`} />
      </StatGrid>
      <ChartSummary>{aria}</ChartSummary>
      <BalanceBars A={s.A} D={s.D} A2={r.new_assets} E2={r.new_equity} />
      <ChartFrame label={aria} height={(w) => Math.max(240, Math.round(w >= 576 ? w * 0.45 : w * 0.7))}>
        {(w, h) => {
          const m = { l: 56, r: 14, t: 18, b: 40 }
          const ymax = Math.max(s.D, r.new_assets, r.target_debt, ...curve.map((p) => p[1]), 1) * 1.08
          const x = linear(0, xmax, m.l, w - m.r)
          const y = linear(0, ymax, h - m.b, m.t)
          return (
            <>
              {niceTicks(0, ymax, 4).map((tk) => (
                <g key={tk}>
                  <line x1={m.l} x2={w - m.r} y1={y(tk)} y2={y(tk)} className={tk === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                  <text x={m.l - 6} y={y(tk)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {compact(tk)}
                  </text>
                </g>
              ))}
              {niceTicks(0, xmax, w < 480 ? 3 : 6).map((tk) => (
                <text key={tk} x={x(tk)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {tk}
                </text>
              ))}
              <line x1={m.l} x2={w - m.r} y1={y(r.new_assets)} y2={y(r.new_assets)} className="stroke-ink-muted" strokeDasharray="2 4" strokeWidth={1.5} />
              <text x={w - m.r} y={y(r.new_assets) - 6} textAnchor="end" className={NOTE}>
                assets after the fall
              </text>
              <line x1={m.l} x2={w - m.r} y1={y(r.target_debt)} y2={y(r.target_debt)} className="stroke-ink" strokeDasharray="6 4" strokeWidth={1.5} />
              <text x={w - m.r} y={y(r.target_debt) + 16} textAnchor="end" className={NOTE}>
                target debt
              </text>
              <polyline points={curve.map(([t, v]) => `${x(t).toFixed(1)},${y(v).toFixed(1)}`).join(' ')} fill="none" className="stroke-accent" strokeWidth={2.75} />
              {r.state === 'OK' ? <circle cx={x(r.years as number)} cy={y(r.target_debt)} r={5.5} className="fill-accent stroke-paper" strokeWidth={1.5} /> : null}
              {r.state === 'NEVER' ? (
                <text x={(m.l + w - m.r) / 2} y={m.t + 14} textAnchor="middle" className={KEY}>
                  never reaches target
                </text>
              ) : null}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                years
              </text>
              <text x={m.l} y={11} className={AXIS_LABEL}>
                debt outstanding (units)
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Debt outstanding' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Target debt' },
          { swatch: lineSwatch('stroke-ink-muted', '2 4'), label: 'Assets after the fall' },
          { swatch: boxSwatch('bg-accent'), label: 'Years to target (marker)' },
        ]}
      />
    </Figure>
  )
}
const KEY = 'fill-ink text-[14px] font-semibold'

/** Before/after balance-sheet bar pair: assets against debt + equity; negative equity hangs left of zero. */
function BalanceBars({ A, D, A2, E2 }: { A: number; D: number; A2: number; E2: number }) {
  const E = A - D
  const rows = [
    { key: 'Before', assets: A, debt: D, eq: E },
    { key: 'After', assets: A2, debt: D, eq: E2 },
  ]
  const lo = Math.min(0, E, E2)
  const hi = Math.max(A, D + Math.max(E, 0), D, A2, 1)
  const label = `Balance sheets. Before the fall: assets ${num(A, 0)}, debt ${num(D, 0)}, equity ${num(E, 0)}. After: assets ${num(A2, 1)}, debt ${num(D, 0)}, equity ${num(E2, 1)}.`
  return (
    <div className="mb-4">
      <ChartFrame label={label} height={() => 150}>
        {(w, h) => {
          const m = { l: 8, r: 8, t: 6, b: 6 }
          const x = linear(lo, hi, m.l, w - m.r)
          const rowH = 14
          return (
            <>
              {rows.map((row, gi) => {
                const y0 = m.t + gi * 70
                return (
                  <g key={row.key}>
                    <text x={m.l} y={y0 + 11} className={KEYTXT}>
                      {row.key}: assets {num(row.assets, row.key === 'Before' ? 0 : 1)}
                    </text>
                    <rect x={x(0)} y={y0 + 16} width={Math.max(0, x(row.assets) - x(0))} height={rowH} className="fill-paper stroke-ink" strokeWidth={1.5} />
                    <text x={m.l} y={y0 + 50} className={NOTE}>
                      debt {num(row.debt, 0)} + equity {num(row.eq, row.key === 'Before' ? 0 : 1)}
                    </text>
                    <rect x={x(0)} y={y0 + 54} width={Math.max(0, x(row.debt) - x(0))} height={rowH} className="fill-ink-muted" />
                    {row.eq >= 0 ? <rect x={x(row.debt)} y={y0 + 54} width={x(row.debt + row.eq) - x(row.debt)} height={rowH} className="fill-accent-soft stroke-accent" strokeWidth={1.25} /> : <rect x={x(row.eq)} y={y0 + 54} width={x(0) - x(row.eq)} height={rowH} className="fill-accent" />}
                  </g>
                )
              })}
              <line x1={x(0)} x2={x(0)} y1={m.t + 14} y2={h - m.b} className="stroke-ink" strokeWidth={1} />
            </>
          )
        }}
      </ChartFrame>
    </div>
  )
}

/* =========================================================== Figure 11: Koo's leakage staircase (static) */

const KOO = graphData.koo_staircase as { no_policy: number[]; g50: number[]; g100: number[] }

function KooLeakageStaircase() {
  const n = KOO.no_policy.length - 1
  const label = `Three paths of income over ${n} rounds. With no policy, income falls from 1,000 to 900, 810, 729 and on toward ${KOO.no_policy[n].toFixed(0)}. With government borrowing of 50 a round it converges toward 500. With 100 a round it stays flat at 1,000.`
  const steps = (ys: number[], x: (t: number) => number, y: (v: number) => number) => ys.reduce((d, v, t) => (t === 0 ? `M${x(0)},${y(v)}` : `${d} H${x(t)} V${y(v)}`), '')
  return (
    <Figure
      idPrefix="bb-koo"
      number={NUM['koo-leakage-staircase']}
      title="Koo’s staircase: income when savings are not borrowed"
      evidence={['FORMAL MODEL', 'PRACTITIONER']}
      note={<>Koo’s example: when 10 percent of income is saved and nobody borrows it, income falls by 10 percent each round. Government borrowing of ¥100 a round holds it steady. The printed values 1,000, 900, 810 and 729 are Koo’s; the other paths use the same arithmetic.</>}
    >
      <KindBadge>Source example + identity</KindBadge>
      <ChartFrame label={label} height={(w) => (w < 480 ? 280 : 340)}>
        {(w, h) => {
          const m = { l: 52, r: 18, t: 22, b: 40 }
          const x = linear(0, n, m.l, w - m.r)
          const y = linear(0, 1100, h - m.b, m.t)
          return (
            <>
              {[0, 250, 500, 750, 1000].map((tk) => (
                <g key={tk}>
                  <line x1={m.l} x2={w - m.r} y1={y(tk)} y2={y(tk)} className={tk === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                  <text x={m.l - 6} y={y(tk)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {num(tk, 0)}
                  </text>
                </g>
              ))}
              {[0, 3, 6, 9, 12].map((tk) => (
                <text key={tk} x={x(tk)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {tk}
                </text>
              ))}
              <path d={steps(KOO.g100, x, y)} fill="none" className="stroke-ink-faint" strokeWidth={2.25} />
              <path d={steps(KOO.g50, x, y)} fill="none" className="stroke-ink" strokeWidth={2.25} strokeDasharray="6 4" />
              <path d={steps(KOO.no_policy, x, y)} fill="none" className="stroke-accent" strokeWidth={2.75} />
              {KOO.no_policy.slice(0, 4).map((v, t) => (
                <g key={t}>
                  <circle cx={x(t)} cy={y(v)} r={3.5} className="fill-accent" />
                  <text x={x(t) + 6} y={y(v) + (t === 0 ? 18 : -9)} className={NOTE}>
                    {Math.round(v).toLocaleString('en-US')}
                  </text>
                </g>
              ))}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                round
              </text>
              <text x={m.l} y={11} className={AXIS_LABEL}>
                income (¥)
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'No policy: nobody borrows the savings' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Government borrows and spends ¥50 a round' },
          { swatch: lineSwatch('stroke-ink-faint'), label: 'Government borrows and spends ¥100 a round' },
        ]}
      />
      <ChartSummary>{label}</ChartSummary>
    </Figure>
  )
}

/* =========================================================== Figure 12: balance-sheet recession simulator (I6) */

const I6_DEFAULTS = { Y0: 1000, s: 0.1, b: 0, R: 0, G: 0, n: 12 }
const KOO_DEFAULT_STATE = (s: typeof I6_DEFAULTS) => s.Y0 === 1000 && Math.abs(s.s - 0.1) < 1e-9 && s.b === 0 && s.R === 0 && s.G === 0

function BalanceSheetRecessionSimulator() {
  const [s, setS] = useState(I6_DEFAULTS)
  const set = (k: keyof typeof I6_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const r = leakagePath(s.Y0, s.s, s.b, s.n, s.G, s.R)
  const last = r.path[r.path.length - 1]
  const fillG = roundStep(r.fiscal_need, 5)
  const fillClamped = Math.min(300, fillG)
  const stateWord = { STABLE: 'STABLE', CONVERGES: 'CONVERGES', DRIFTS: 'DRIFTS', COLLAPSED: 'COLLAPSED' }[r.state]
  const stateText =
    r.state === 'STABLE'
      ? 'No leakage: every saved yen is borrowed and spent.'
      : r.state === 'DRIFTS'
        ? 'Income changes by G − R every round, with no fixed point.'
        : r.state === 'COLLAPSED'
          ? 'Model has no meaning below zero income: the path is cut at 0.'
          : 'Income settles toward the fixed point.'
  const fixedText = r.fixed_point === null ? { v: 'None', sub: r.state === 'STABLE' ? 'No leakage, so income stays where it is.' : 'With no leakage and G ≠ R there is no fixed point.' } : { v: num(r.fixed_point, 1), sub: r.fixed_point < 0 ? 'Negative: income would reach zero first.' : '(G − R) / k: where income settles.' }
  const aria = `Staircase of income over ${r.path.length - 1} rounds starting at ${num(s.Y0, 0)}. After round ${r.path.length - 1} income is ${num(last, 1)}. State: ${stateWord.toLowerCase()}.`
  const showKoo = KOO_DEFAULT_STATE(s)
  return (
    <Figure
      idPrefix="bb-leak"
      number={NUM['balance-sheet-recession-simulator']}
      kind="Interactive"
      title="Savings nobody borrows: Koo’s leakage arithmetic"
      evidence={['FORMAL MODEL', 'PRACTITIONER']}
      note={
        <>
          Equation 9: Y<sub>t+1</sub> = (1 − k)Y<sub>t</sub> − R + G with leak rate k = s(1 − b); fixed point Y* = (G − R)/k; spending that holds income at Y₀ is G = kY₀ + R. Stylised: no consumption floor, no prices, no time scale. It shows direction, not size.
          The ¥1,000 example is Koo’s; every other input is illustrative.
        </>
      }
    >
      <KindBadge>{THEORETICAL}</KindBadge>
      <Toolbar>
        <button
          type="button"
          onClick={() => setS((o) => ({ ...o, G: fillClamped }))}
          className="label-mono rounded-sm border border-accent/70 bg-accent-soft px-3 py-1.5 text-ink transition-colors hover:border-accent"
        >
          Fill the gap
        </button>
        <ResetButton onClick={() => setS(I6_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Starting income, Y₀" value={s.Y0} min={100} max={2000} step={10} onChange={set('Y0')} format={(v) => `¥${num(v, 0)}`} unit="¥" />
        <SliderField label="Saving rate, s" value={s.s} min={0} max={0.4} step={0.01} onChange={set('s')} format={fmtPctField(0)} inputScale={100} unit="%" />
        <SliderField label="Share of savings borrowed and spent, b" value={s.b} min={0} max={1} step={0.05} onChange={set('b')} format={fmtPctField(0)} inputScale={100} unit="%" />
        <SliderField label="Net corporate debt repayment per round, R" value={s.R} min={0} max={200} step={5} onChange={set('R')} format={(v) => `¥${num(v, 0)} per round`} unit="¥" />
        <SliderField label="Government borrowing-and-spending per round, G" value={s.G} min={0} max={300} step={5} onChange={set('G')} format={(v) => `¥${num(v, 0)} per round`} unit="¥" />
        <SliderField label="Rounds shown, n" value={s.n} min={5} max={40} step={1} onChange={set('n')} format={(v) => `${v} rounds`} unit="rounds" />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Leak rate k" value={<span data-testid="i6-k">{pc(r.leak_rate, 1)}</span>} sub="Share of income that leaves the circuit each round: s(1 − b)." />
        <Stat label="Income after the last round" value={<span data-testid="i6-last">{num(last, 1)}</span>} sub={`After ${r.path.length - 1} of ${s.n} rounds.`} emphasis />
        <Stat label="Fixed point Y*" value={<span data-testid="i6-fixed">{fixedText.v}</span>} sub={fixedText.sub} />
        <Stat label="Spending that holds income at Y₀" value={<span data-testid="i6-hold">{num(r.fiscal_need, 1)}</span>} sub={fillG !== r.fiscal_need || fillG > 300 ? `kY₀ + R exactly; the button rounds to the slider step${fillG > 300 ? ' and caps at 300' : ''}.` : 'kY₀ + R: the G that makes the path flat.'} />
        <Stat label="State" value={<span data-testid="i6-state" data-state={r.state} className="text-lg">{stateWord}</span>} sub={stateText} />
      </StatGrid>
      <ChartSummary>{aria}</ChartSummary>
      <ChartFrame label={aria} height={(w) => (w < 480 ? 260 : 320)}>
        {(w, h) => {
          const m = { l: 52, r: 14, t: 20, b: 38 }
          const slots = s.n + 1
          const ymax = Math.max(s.Y0, ...r.path, r.fixed_point !== null && r.fixed_point > 0 ? r.fixed_point : 0) * 1.1
          const y = linear(0, ymax, h - m.b, m.t)
          const bw = (w - m.l - m.r) / slots
          const xc = (t: number) => m.l + bw * (t + 0.5)
          const barW = Math.max(2, bw * 0.7)
          const labelOk = bw >= 14
          return (
            <>
              {niceTicks(0, ymax, 4).map((tk) => (
                <g key={tk}>
                  <line x1={m.l} x2={w - m.r} y1={y(tk)} y2={y(tk)} className={tk === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                  <text x={m.l - 6} y={y(tk)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {compact(tk)}
                  </text>
                </g>
              ))}
              {r.path.map((v, t) => (
                <rect key={t} x={xc(t) - barW / 2} y={y(v)} width={barW} height={Math.max(0, y(0) - y(v))} className="fill-accent" opacity={0.9} />
              ))}
              {showKoo && labelOk
                ? r.path.slice(0, 4).map((v, t) => (
                    <text key={`k${t}`} x={xc(t)} y={y(v) - 6} textAnchor="middle" className={NOTE}>
                      {Math.round(v).toLocaleString('en-US')}
                    </text>
                  ))
                : null}
              <line x1={m.l} x2={w - m.r} y1={y(s.Y0)} y2={y(s.Y0)} className="stroke-ink-muted" strokeDasharray="2 4" strokeWidth={1.25} />
              {r.fixed_point !== null && r.fixed_point > 0 ? <line x1={m.l} x2={w - m.r} y1={y(r.fixed_point)} y2={y(r.fixed_point)} className="stroke-ink" strokeDasharray="6 4" strokeWidth={1.5} /> : null}
              {niceTicks(0, s.n, w < 480 ? 3 : 6).map((tk) => (
                <text key={`x${tk}`} x={xc(tk)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {tk}
                </text>
              ))}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                round
              </text>
              <text x={m.l} y={11} className={AXIS_LABEL}>
                income (¥)
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: boxSwatch('bg-accent'), label: 'Income in each round' },
          { swatch: lineSwatch('stroke-ink-muted', '2 4'), label: 'Starting income Y₀' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Fixed point Y* (when it exists)' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== cover */

export function BorrowedBeliefCover() {
  const W = 1200
  const H = 630
  const layers = 9
  const widths = Array.from({ length: layers }, (_, i) => Math.round(1000 - (880 * i) / (layers - 1)))
  const top = 62
  const pitch = 46
  return (
    <figure className="mb-10">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="bb-cover-desc" className="block h-auto w-full rounded-sm border border-line bg-paper">
        <desc id="bb-cover-desc">An upside-down pyramid of fading bars resting on one solid bar.</desc>
        {widths.map((wd, i) => (
          <rect key={i} x={(W - wd) / 2} y={top + i * pitch} width={wd} height={26} rx={2} className="fill-accent" opacity={Number((0.2 + (0.8 * i) / (layers - 1)).toFixed(3))} />
        ))}
        <rect x={(W - 220) / 2} y={top + layers * pitch + 6} width={220} height={36} rx={2} className="fill-ink" />
      </svg>
      <figcaption className="mt-2 text-sm text-ink-faint">Cover: an upside-down pyramid of price layers resting on a single bar of debt.</figcaption>
    </figure>
  )
}

/* =========================================================== dispatch */

export function BorrowedBeliefVisual({ id }: { id: string }) {
  switch (id) {
    case 'bubble-anatomy-diagram':
      return <BubbleAnatomyDiagram />
    case 'implied-growth-calculator':
      return <ImpliedGrowthCalculator />
    case 'margin-ladder-diagram':
      return <MarginLadderDiagram />
    case 'margin-leverage-calculator':
      return <MarginLeverageCalculator />
    case 'crash-hazard-fan':
      return <CrashHazardFan />
    case 'crash-hazard-explorer':
      return <CrashHazardExplorer />
    case 'collateral-loop-simulator':
      return <CollateralLoopSimulator />
    case 'peak-to-trough-chart':
      return <PeakToTroughChart />
    case 'balance-sheet-asymmetry-diagram':
      return <BalanceSheetAsymmetryDiagram />
    case 'deleveraging-clock':
      return <DeleveragingClock />
    case 'koo-leakage-staircase':
      return <KooLeakageStaircase />
    case 'balance-sheet-recession-simulator':
      return <BalanceSheetRecessionSimulator />
    default:
      return null
  }
}
