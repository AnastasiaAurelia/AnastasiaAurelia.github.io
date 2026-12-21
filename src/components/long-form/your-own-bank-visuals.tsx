import { useId, useMemo, useState, type ReactNode } from 'react'
import {
  annuityDueFv,
  cashValuePath,
  financingCosts,
  isolatedBankExpansion,
  levelPayment,
  liquidityRunway,
  loanClock,
  personalLendingCapacity,
  repayYourself,
  spreadCost,
  systemExpansion,
  type LoanClockResult,
} from '@/lib/your-own-bank-math'
import graphData from '@/content/articles/data/your-own-bank-graph-data.json'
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
import { YOUR_OWN_BANK_FIGURE_NUMBERS as NUM } from './your-own-bank-visual-ids'

/**
 * Native figures and calculators for "What If You Were Your Own Bank? The Arithmetic of Borrowing From Yourself".
 * Every number is computed live from src/lib/your-own-bank-math.ts, which is checked case by case against the
 * private Python reference model (55-case parity fixture). All inputs are ILLUSTRATIVE and currency-neutral; none
 * describes a particular insurance product, and nothing here is financial, insurance or tax advice.
 */

/* ----------------------------------------------------------------------------- formatting */

const nf0 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
const nf2 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** Currency-neutral amount: 2 dp under 100,000, 0 dp above, thousands separators, true minus sign. */
export function fmtAmt(v: number | null): string {
  if (v === null || !Number.isFinite(v)) return '—'
  const a = Math.abs(v)
  const s = a < 100000 ? nf2.format(a) : nf0.format(a)
  const isZero = a < 100000 ? a < 0.005 : a < 0.5
  return v < 0 && !isZero ? `−${s}` : s
}
const fmtInt = (v: number) => nf0.format(Math.round(v))
/** Rates at 2 dp with a true minus; null → em dash. */
export function fmtRate(v: number | null): string {
  if (v === null || !Number.isFinite(v)) return '—'
  const x = Number((v * 100).toFixed(2))
  return `${x < 0 ? '−' : ''}${Math.abs(x).toFixed(2)}%`
}
const fmtPct0 = (v: number) => `${Math.round(v * 100)}%`
const fmtPct1 = (v: number) => `${(v * 100).toFixed(1)}%`
/** Compact amount for tight chart labels. */
function fmtCompact(v: number): string {
  if (!Number.isFinite(v)) return '—'
  const a = Math.abs(v)
  const sign = v < 0 ? '−' : ''
  if (a >= 1e6) return `${sign}${(a / 1e6).toFixed(a >= 1e7 ? 1 : 2).replace(/\.?0+$/, '')}M`
  if (a >= 1e5) return `${sign}${Math.round(a / 1e3)}k`
  return `${sign}${nf0.format(Math.round(a))}`
}
const word = (s: string) => s.replace(/_/g, ' ')

const DISCLAIMER = 'Illustrative inputs. Not a description of any insurance product, and not financial, insurance or tax advice.'

function KindBadge({ children }: { children: ReactNode }) {
  return <p className="label-mono mb-4 inline-block rounded-sm border border-line-strong px-2 py-1 text-ink-muted">{children}</p>
}
function Toolbar({ children }: { children: ReactNode }) {
  return <div className="mb-5 flex flex-wrap items-center gap-3">{children}</div>
}
function Note({ children }: { children: ReactNode }) {
  return (
    <>
      {children} <span className="block pt-1 text-ink-faint">{DISCLAIMER}</span>
    </>
  )
}

const AMT_UNIT = 'units'

function MoneyField(p: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; unit?: string; hint?: string }) {
  return <SliderField {...p} format={(v) => `${fmtAmt(v)} ${p.unit ?? AMT_UNIT}`} unit={p.unit ?? AMT_UNIT} />
}
function RateField(p: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; unit?: string; hint?: string }) {
  return <SliderField {...p} format={(v) => `${fmtRate(v)}${p.unit === undefined || p.unit === '%/yr' ? ' a year' : ''}`} inputScale={100} unit={p.unit ?? '%/yr'} />
}
function CountField(p: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; unit: string; hint?: string }) {
  return <SliderField {...p} format={(v) => `${fmtInt(v)} ${p.unit}`} />
}

const useSet = <T extends object>(init: T) => {
  const [s, setS] = useState<T>(init)
  const set = <K extends keyof T>(k: K) => (v: T[K]) => setS((o) => ({ ...o, [k]: v }))
  return [s, set, setS] as const
}

/* =========================================================== F1: three balance sheets (static) */

type Box = { label: string[]; h: number; dashed?: boolean; accent?: boolean }

function Account({ title, assets, liabilities, arrow }: { title: string; assets: Box[]; liabilities: Box[]; arrow?: { from: number; to: number; label: string } }) {
  const W = 260
  const top = 62
  const colW = 104
  const xA = 12
  const xL = W - 12 - colW
  const stack = (boxes: Box[], x: number) => {
    let y = top
    return boxes.map((b, i) => {
      const y0 = y
      y += b.h
      return (
        <g key={i}>
          <rect
            x={x}
            y={y0}
            width={colW}
            height={b.h}
            className={b.accent ? 'fill-accent-soft stroke-accent' : 'fill-paper stroke-line-strong'}
            strokeWidth={1.5}
            strokeDasharray={b.dashed ? '5 3' : undefined}
          />
          {b.label.map((t, j) => (
            <text
              key={j}
              x={x + colW / 2}
              y={y0 + b.h / 2 + (j - (b.label.length - 1) / 2) * 15}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-ink"
              fontSize={13}
            >
              {t}
            </text>
          ))}
        </g>
      )
    })
  }
  const total = assets.reduce((a, b) => a + b.h, 0)
  const mid = (boxes: Box[], idx: number) => top + boxes.slice(0, idx).reduce((a, b) => a + b.h, 0) + boxes[idx].h / 2
  const mk = `own-bank-arrow-${title.replace(/\W/g, '')}`
  return (
    <svg viewBox={`0 0 ${W} ${top + total + (arrow ? 30 : 14)}`} role="img" aria-label={`${title}: assets ${assets.map((b) => b.label.join(' ')).join(', ')}; liabilities ${liabilities.map((b) => b.label.join(' ')).join(', ')}.`} className="block h-auto w-full">
      <defs>
        <marker id={mk} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" className="fill-accent" />
        </marker>
      </defs>
      <text x={W / 2} y={20} textAnchor="middle" className="fill-ink" fontSize={15} fontWeight={600}>
        {title}
      </text>
      <text x={xA + colW / 2} y={50} textAnchor="middle" className="fill-ink-muted" fontSize={12}>
        Assets
      </text>
      <text x={xL + colW / 2} y={50} textAnchor="middle" className="fill-ink-muted" fontSize={12}>
        Liabilities
      </text>
      {stack(assets, xA)}
      {stack(liabilities, xL)}
      {arrow ? (
        <>
          <path
            d={`M ${xA + colW} ${mid(assets, arrow.from)} L ${xL - 2} ${mid(liabilities, arrow.to)}`}
            className="stroke-accent"
            strokeWidth={1.8}
            strokeDasharray="6 4"
            fill="none"
            markerEnd={`url(#${mk})`}
          />
          <text x={W / 2} y={top + total + 22} textAnchor="middle" className="fill-accent" fontSize={13}>
            {arrow.label}
          </text>
        </>
      ) : null}
    </svg>
  )
}

function OwnBankBalanceSheetDiagram() {
  const [ref, width] = useContainerWidth()
  const wide = width >= 720
  const panels = [
    {
      key: 'bank',
      title: 'A bank',
      assets: [
        { label: ['Reserves'], h: 34 },
        { label: ['Loans'], h: 126, accent: true },
      ],
      liabilities: [{ label: ['Deposits'], h: 160, accent: true }],
      arrow: { from: 1, to: 0, label: 'lending creates deposits' },
      caption: 'Lending creates deposits: deposits exceed reserves, so the loan is money that did not exist before.',
    },
    {
      key: 'insurer',
      title: 'An insurer',
      assets: [
        { label: ['Policy loans'], h: 40, accent: true },
        { label: ['Other', 'investments'], h: 120 },
      ],
      liabilities: [{ label: ['Policy', 'reserves'], h: 160 }],
      arrow: { from: 1, to: 0, label: 'funded from its own money' },
      caption: 'A policy loan is paid out of money the insurer already holds: it “must get the money from somewhere” (E03).',
    },
    {
      key: 'you',
      title: 'You',
      assets: [
        { label: ['Cash value', '(pledged)'], h: 100, dashed: true },
        { label: ['Cash', 'borrowed'], h: 60 },
      ],
      liabilities: [
        { label: ['Loan from', 'the insurer'], h: 60, accent: true },
        { label: ['Your equity'], h: 100 },
      ],
      caption: 'You can pledge what you own and borrow against it. No deposit is created: you take on a liability to get the cash.',
    },
  ]
  return (
    <Figure
      idPrefix="yob-balance"
      number={NUM['own-bank-balance-sheet-diagram']}
      title="Three balance sheets: a bank creates deposits, an insurer lends what it holds, and you pledge what you own"
      evidence={['CONCEPTUAL']}
      note={
        <>
          A conceptual sketch, not to scale; box heights are only meant to balance each side. E03 is this article’s evidence reference for the
          insurer’s funding of policy loans.
        </>
      }
    >
      <KindBadge>Conceptual diagram</KindBadge>
      <p className="mb-4 text-sm leading-relaxed text-ink-muted">
        A bank can lend money that did not exist before. An insurer lends money it already has. You can pledge what you own.
      </p>
      <div ref={ref} className={wide ? 'grid grid-cols-3 gap-6' : 'flex flex-col gap-8'}>
        {panels.map((p) => (
          <div key={p.key} className={wide ? '' : 'mx-auto w-full max-w-[22rem]'} data-panel={p.key}>
            <Account title={p.title} assets={p.assets} liabilities={p.liabilities} arrow={p.arrow} />
            <p className="mt-2 text-sm leading-snug text-ink-muted">{p.caption}</p>
          </div>
        ))}
      </div>
    </Figure>
  )
}

/* =========================================================== I1: finance everything */

const I1_DEFAULTS = { price: 30000, years: 5, r: 0.06, ib: 0.07, ip: 0.05, c: 0.04, dr: 'off', cl: 0.02 }

function FinancingChart({ res }: { res: ReturnType<typeof financingCosts> }) {
  const bars: { key: 'pay_cash' | 'bank_loan' | 'withdraw_from_policy' | 'policy_loan'; label: string[] }[] = [
    { key: 'pay_cash', label: ['Pay', 'cash'] },
    { key: 'bank_loan', label: ['Bank', 'loan'] },
    { key: 'withdraw_from_policy', label: ['Withdraw', 'from policy'] },
    { key: 'policy_loan', label: ['Policy', 'loan'] },
  ]
  const summary = bars
    .map((b) => `${b.label.join(' ')} ${fmtAmt(res.excess_cost[b.key])}, effective rate ${fmtRate(res.effective_rate[b.key])}`)
    .join('; ')
  return (
    <ChartFrame label={`Excess cost of four ways to pay, in two separate pools. ${summary}.`} height={(w) => (w < 480 ? 280 : 320)}>
      {(w, h) => {
        const m = { l: 56, r: 10, t: 40, b: 70 }
        const vals = bars.map((b) => res.excess_cost[b.key])
        const lo = Math.min(0, ...vals)
        const hi = Math.max(0, ...vals)
        const span = hi - lo || 1
        const y = linear(lo - (lo < 0 ? span * 0.05 : 0), hi + span * 0.02, h - m.b, m.t)
        const plotW = w - m.l - m.r
        const unit = plotW / 4.8
        const gap = unit * 0.8
        const bx = (i: number) => m.l + i * unit + (i >= 2 ? gap : 0)
        const bw = unit * 0.62
        return (
          <>
            {niceTicks(lo, hi, 4).map((t) => (
              <g key={t}>
                <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                  {fmtCompact(t)}
                </text>
              </g>
            ))}
            {bars.map((b, i) => {
              const v = vals[i]
              const x0 = bx(i) + (unit - bw) / 2
              const yTop = Math.min(y(v), y(0))
              const barH = Math.max(1, Math.abs(y(v) - y(0)))
              const topLabelY = v >= 0 ? yTop : y(0)
              return (
                <g key={b.key}>
                  <rect x={x0} y={yTop} width={bw} height={barH} className={i < 2 ? 'fill-accent' : 'fill-accent/45'} />
                  <text x={x0 + bw / 2} y={topLabelY - 18} textAnchor="middle" className="fill-ink text-[12px]">
                    {fmtCompact(v)}
                  </text>
                  <text x={x0 + bw / 2} y={topLabelY - 5} textAnchor="middle" className="fill-ink-muted text-[11px]">
                    {fmtRate(res.effective_rate[b.key])}
                  </text>
                  {b.label.map((t, j) => (
                    <text key={j} x={x0 + bw / 2} y={h - m.b + 16 + j * 13} textAnchor="middle" className={TICK}>
                      {t}
                    </text>
                  ))}
                </g>
              )
            })}
            <text x={(bx(0) + bx(1) + unit) / 2} y={h - 8} textAnchor="middle" className={NOTE}>
              Money invested
            </text>
            <text x={(bx(2) + bx(3) + unit) / 2} y={h - 8} textAnchor="middle" className={NOTE}>
              Money in a policy
            </text>
            <line x1={bx(1) + unit + gap / 2} x2={bx(1) + unit + gap / 2} y1={m.t - 6} y2={h - m.b + 52} className="stroke-line-strong" strokeDasharray="3 4" />
          </>
        )
      }}
    </ChartFrame>
  )
}

function FinanceEverythingCalculator() {
  const [s, set, setS] = useSet(I1_DEFAULTS)
  const dr = s.dr === 'on'
  const res = financingCosts(s.price, s.years, s.r, s.ib, s.ip, s.c, dr ? s.cl : null)
  const eff = (k: keyof typeof res.effective_rate) => (res.state === 'NO_HORIZON' ? '— (no horizon)' : fmtRate(res.effective_rate[k]))
  const v1 = res.investment_pool_verdict
  const v2 = res.policy_pool_verdict
  return (
    <Figure
      idPrefix="yob-finance"
      number={NUM['finance-everything-calculator']}
      kind="Interactive"
      title="You finance everything you buy: four ways to pay, one yardstick"
      evidence={['FORMAL MODEL']}
      note={
        <Note>
          Equation 1: the shortfall at the horizon is P(1+r)^T for paying cash, P(1+i<sub>b</sub>)^T for a bank loan, P(1+c)^T for a withdrawal
          and P(1+i<sub>p</sub>)^T − P[(1+c<sub>ℓ</sub>)^T − (1+c)^T] for a policy loan. “Excess cost” is the shortfall minus the price. Certain
          returns; no taxes, fees or risk; rates are illustrative.
        </Note>
      }
    >
      <KindBadge>Illustrative model</KindBadge>
      <Toolbar>
        <Toggle
          label="Crediting on the loaned part differs (direct recognition)"
          value={s.dr}
          onChange={set('dr')}
          options={[
            { value: 'off', label: 'Crediting unchanged by the loan' },
            { value: 'on', label: 'Crediting on the loaned part differs (direct recognition)' },
          ]}
        />
        <ResetButton onClick={() => setS(I1_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <MoneyField label="Price, P" value={s.price} min={1000} max={200000} step={500} onChange={set('price')} />
        <CountField label="Horizon, T" value={s.years} min={0} max={30} step={1} onChange={set('years')} unit="years" />
        <RateField label="Return on invested money, r" value={s.r} min={-0.05} max={0.15} step={0.0025} onChange={set('r')} />
        <RateField label="Bank loan rate, i_b" value={s.ib} min={0} max={0.25} step={0.0025} onChange={set('ib')} />
        <RateField label="Policy loan rate, i_p" value={s.ip} min={0} max={0.12} step={0.0025} onChange={set('ip')} />
        <RateField label="Policy crediting rate, c" value={s.c} min={0} max={0.08} step={0.0025} onChange={set('c')} />
        {dr ? <RateField label="Crediting on the loaned part, c_ℓ" value={s.cl} min={0} max={0.08} step={0.0025} onChange={set('cl')} /> : null}
      </ControlGrid>
      {res.state === 'NO_HORIZON' ? (
        <p className="mt-4 text-sm text-ink" role="status" data-testid="i1-state" data-state="NO_HORIZON">
          <span className="label-mono">NO HORIZON</span> With T = 0 nothing has had time to grow, so every excess cost is 0.00 and the effective
          rates are not defined.
        </p>
      ) : (
        <span data-testid="i1-state" data-state="OK" hidden />
      )}
      <div className="mt-6 grid gap-6">
        <section aria-label="Money invested">
          <h4 className="label-mono mb-2 text-ink-muted">Panel 1 · Money invested</h4>
          <StatGrid cols={3}>
            <Stat label="Pay cash" value={fmtAmt(res.excess_cost.pay_cash)} sub={`Excess cost · effective rate ${eff('pay_cash')}`} />
            <Stat label="Bank loan" value={fmtAmt(res.excess_cost.bank_loan)} sub={`Excess cost · effective rate ${eff('bank_loan')}`} />
            <Stat
              label="Verdict (money invested)"
              value={<span data-testid="i1-verdict-invested" data-verdict={v1} className="text-lg">{word(v1)}</span>}
              sub={v1 === 'EQUAL' ? 'The loan rate equals the return the money keeps earning.' : v1 === 'BORROW_CHEAPER' ? 'The loan rate is below the return.' : 'The loan rate is above the return.'}
              emphasis
            />
          </StatGrid>
        </section>
        <section aria-label="Money in a policy">
          <h4 className="label-mono mb-2 text-ink-muted">Panel 2 · Money in a policy</h4>
          <StatGrid cols={3}>
            <Stat label="Withdraw from policy" value={fmtAmt(res.excess_cost.withdraw_from_policy)} sub={`Excess cost · effective rate ${eff('withdraw_from_policy')}`} />
            <Stat label="Policy loan" value={fmtAmt(res.excess_cost.policy_loan)} sub={`Excess cost · effective rate ${eff('policy_loan')}`} />
            <Stat
              label="Verdict (money in a policy)"
              value={<span data-testid="i1-verdict-policy" data-verdict={v2} className="text-lg">{word(v2)}</span>}
              sub={v2 === 'EQUAL' ? 'The effective loan cost equals the crediting rate.' : v2 === 'LOAN_CHEAPER' ? 'The loan costs less than the withdrawal gives up.' : 'The withdrawal gives up less than the loan costs.'}
              emphasis
            />
          </StatGrid>
        </section>
      </div>
      <p className="mt-3 text-sm text-ink-muted">Compare within a panel. Across panels, the difference is where the money sits (r vs c).</p>
      <div className="mt-5">
        <FinancingChart res={res} />
      </div>
      <Legend
        items={[
          { swatch: boxSwatch('bg-accent'), label: 'Money invested (pay cash, bank loan)' },
          { swatch: boxSwatch('bg-accent/45'), label: 'Money in a policy (withdraw, policy loan)' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== I2: loan clock */

const I2_DEFAULTS = { v0: 100000, l0: 50000, i: 0.06, c: 0.04, m: 0.9, rep: 0 }
const HORIZON = 60

const CLOCK_STATE_TEXT: Record<string, string> = {
  LIMIT_REACHED: 'Loan plus interest reaches the action threshold.',
  REPAID: 'Repayments clear the loan before it reaches the threshold.',
  AT_LIMIT_NOW: 'The loan is already at or above the threshold.',
  NOT_WITHIN_HORIZON: 'Not reached within the 60-year horizon shown.',
}

function clockLine(r: LoanClockResult, rep: number, loan: number): { value: string; sub: string } {
  switch (r.state) {
    case 'AT_LIMIT_NOW':
      return { value: 'Now', sub: 'Year 0: the loan is already at or above the threshold.' }
    case 'NEVER':
      return { value: 'Never', sub: loan === 0 && rep === 0 ? 'No loan, so there is no clock.' : 'The loan rate is not above the crediting rate, so the gap never closes.' }
    case 'REPAID':
      return { value: `Year ${r.year}`, sub: 'The loan is fully repaid.' }
    case 'LIMIT_REACHED':
      return rep === 0 && r.t_star !== null
        ? { value: `${r.t_star.toFixed(1)} years`, sub: `Closed form; the threshold is crossed in year ${r.year}.` }
        : { value: `Year ${r.year}`, sub: 'Annual stepping with the repayment.' }
    default:
      return rep === 0 && r.t_star !== null
        ? { value: `${r.t_star.toFixed(1)} years`, sub: `Closed form; beyond the ${HORIZON}-year horizon shown.` }
        : { value: `Beyond ${HORIZON} years`, sub: `Not reached within the ${HORIZON}-year horizon.` }
  }
}

function LoanClockChart({ res, m }: { res: LoanClockResult; m: number }) {
  const uid = useId().replace(/:/g, '')
  const limit = res.value_path.map((v) => m * v)
  const loan = res.loan_path
  const crossing = loan.map((l, t) => l >= limit[t] && l > 0)
  return (
    <ChartFrame
      label={`Loan against the action threshold over ${HORIZON} years. ${clockLine(res, 0, 1).value}. State ${word(res.state)}.`}
      height={(w) => (w < 480 ? 240 : 290)}
    >
      {(w, h) => {
        const mg = { l: 62, r: 14, t: 16, b: 38 }
        const limMax = Math.max(...limit)
        const yMax = Math.max(limMax, Math.min(Math.max(...loan), limMax * 1.5)) * 1.05 || 1
        const x = linear(0, HORIZON, mg.l, w - mg.r)
        const y = linear(0, yMax, h - mg.b, mg.t)
        const pts = (arr: number[]) => arr.map((v, t) => `${x(t)},${y(v)}`).join(' ')
        const first = crossing.indexOf(true)
        let area: string | null = null
        if (first >= 0) {
          const idx = loan.map((_, t) => t).filter((t) => t >= first)
          const tStart = res.t_star !== null && res.t_star > 0 && res.t_star < first ? res.t_star : first
          const yStart = tStart === first ? y(loan[first]) : y(limit[first - 1] + (limit[first] - limit[first - 1]) * (tStart - (first - 1)))
          const topPts = [`${x(tStart)},${yStart}`, ...idx.map((t) => `${x(t)},${y(loan[t])}`)]
          const botPts = [...idx].reverse().map((t) => `${x(t)},${y(limit[t])}`)
          area = `${topPts.join(' ')} ${botPts.join(' ')} ${x(tStart)},${yStart}`
        }
        const tMark = res.state === 'LIMIT_REACHED' || res.state === 'AT_LIMIT_NOW' ? (res.t_star !== null && res.t_star <= HORIZON ? res.t_star : res.year) : null
        return (
          <>
            <defs>
              <clipPath id={`${uid}-clip`}>
                <rect x={mg.l} y={mg.t} width={w - mg.l - mg.r} height={h - mg.t - mg.b} />
              </clipPath>
            </defs>
            {niceTicks(0, yMax, 4).map((t) => (
              <g key={t}>
                <line x1={mg.l} x2={w - mg.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                <text x={mg.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                  {fmtCompact(t)}
                </text>
              </g>
            ))}
            {niceTicks(0, HORIZON, w < 480 ? 3 : 6).map((t) => (
              <text key={t} x={x(t)} y={h - mg.b + 16} textAnchor="middle" className={TICK}>
                {t}
              </text>
            ))}
            <g clipPath={`url(#${uid}-clip)`}>
              {area ? <polygon points={area} className="fill-accent/20" /> : null}
              <polyline points={pts(limit)} fill="none" className="stroke-ink" strokeDasharray="6 4" strokeWidth={2} />
              <polyline points={pts(loan)} fill="none" className="stroke-accent" strokeWidth={2.5} />
            </g>
            {tMark !== null && tMark !== undefined ? (
              <g>
                <line x1={x(tMark)} x2={x(tMark)} y1={mg.t} y2={h - mg.b} className="stroke-ink-muted" strokeDasharray="2 3" />
                <circle cx={x(tMark)} cy={y(Math.min(yMax, m * res.value_path[0] * (res.value_path[1] / res.value_path[0]) ** tMark))} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} />
              </g>
            ) : null}
            {res.state === 'NEVER' ? (
              <text x={w - mg.r - 6} y={mg.t + 16} textAnchor="end" className={NOTE}>
                never
              </text>
            ) : null}
            <text x={w - mg.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
              years
            </text>
          </>
        )
      }}
    </ChartFrame>
  )
}

function PolicyLoanClock() {
  const [s, set, setS] = useSet(I2_DEFAULTS)
  const res = loanClock(s.v0, s.l0, s.i, s.c, s.m, s.rep, HORIZON)
  const lapse = loanClock(s.v0, s.l0, s.i, s.c, 1.0, s.rep, HORIZON)
  const main = clockLine(res, s.rep, s.l0)
  const lapseLine = clockLine(lapse, s.rep, s.l0)
  const lapseText =
    lapse.state === 'NEVER'
      ? 'never'
      : lapse.state === 'AT_LIMIT_NOW'
        ? 'now (year 0)'
        : lapse.state === 'REPAID'
          ? `repaid in year ${lapse.year}`
          : lapse.state === 'NOT_WITHIN_HORIZON'
            ? `${lapseLine.value.replace('Beyond', 'beyond')} (beyond the ${HORIZON}-year horizon)`
            : lapseLine.value
  const stopRep = Math.max(0, (s.i - s.c) * s.l0)
  const stateText = res.state === 'NEVER' ? lapseLine.sub : CLOCK_STATE_TEXT[res.state]
  return (
    <Figure
      idPrefix="yob-clock"
      number={NUM['policy-loan-clock']}
      kind="Interactive"
      title="The loan clock: unpaid interest against growing collateral"
      evidence={['FORMAL MODEL']}
      note={
        <Note>
          Equation 2: without repayment, t<sub>limit</sub> = ln(mV₀/L₀) / ln((1+i)/(1+c)) when i &gt; c; with repayment the loan is stepped yearly. The
          policy lapses when loan plus interest reaches the cash surrender value; lower action thresholds are a margin of safety. Constant rates;
          premiums and dividends paid in would raise the cash value and lengthen the clock; real lapse rules are contractual and regulated.
        </Note>
      }
    >
      <KindBadge>Illustrative model</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I2_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <MoneyField label="Cash value now, V₀" value={s.v0} min={1000} max={500000} step={1000} onChange={set('v0')} />
        <MoneyField label="Loan now, L₀" value={s.l0} min={0} max={500000} step={1000} onChange={set('l0')} />
        <RateField label="Loan rate, i" value={s.i} min={0} max={0.12} step={0.0025} onChange={set('i')} />
        <RateField label="Crediting rate, c" value={s.c} min={0} max={0.08} step={0.0025} onChange={set('c')} />
        <SliderField
          label="Action threshold (lapse at 100%)"
          value={s.m}
          min={0.5}
          max={1}
          step={0.01}
          onChange={set('m')}
          format={(v) => `${fmtPct0(v)} of cash value`}
          inputScale={100}
          unit="% of cash value"
          hint="The loan-to-cash-value ratio at which you act. The policy itself lapses at 100%."
        />
        <MoneyField label="Annual repayment, R" value={s.rep} min={0} max={50000} step={500} onChange={set('rep')} unit="units/yr" />
      </ControlGrid>
      <StatGrid cols={4} className="mt-6">
        <Stat label="Years to the action threshold" value={<span data-testid="i2-years">{main.value}</span>} sub={main.sub} emphasis />
        <Stat label="State" value={<span data-testid="i2-state" data-state={res.state}>{word(res.state)}</span>} sub={stateText} />
        <Stat label={`Loan at year ${HORIZON}`} value={fmtAmt(res.loan_path[HORIZON])} />
        <Stat label={`Threshold at year ${HORIZON}`} value={fmtAmt(s.m * res.value_path[HORIZON])} sub={`${fmtPct0(s.m)} of the cash value`} />
      </StatGrid>
      <div aria-live="polite" className="mt-4 border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink">
        <p data-testid="i2-lapse-line" className="font-medium">
          Lapse point (100%): {lapseText}
        </p>
        <p className="mt-1 text-ink-muted">
          The policy lapses when loan plus interest reaches the cash surrender value. The loan-to-cash-value ratio stops rising once the repayment
          exceeds (i − c)·L{' '}
          {s.i > s.c && s.l0 > 0 ? (
            <>
              = <span data-testid="i2-stop">{fmtAmt(stopRep)}</span> a year at the current loan.
            </>
          ) : (
            <>
              (here i ≤ c or there is no loan, so the ratio does not rise even without repayment).
            </>
          )}
        </p>
      </div>
      <div className="mt-5">
        <LoanClockChart res={res} m={s.m} />
      </div>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Loan L(t)' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Action threshold m·V(t)' },
          { swatch: boxSwatch('bg-accent/20'), label: 'Loan at or above the threshold' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== I3: cash value builder */

const I3_TRADITIONAL = { pi: 10000, n: 20, c: 0.04, l1: 0.9, l: 0.05, fee: 0, r: 0.06 }
const I3_DONOHOE = { ...I3_TRADITIONAL, l1: 0.4225 }
const I3_DEFAULTS = I3_TRADITIONAL
const I3_PRESET_LABEL = {
  traditional: 'Traditional, coverage-first design (illustrative)',
  donohoe: 'Donohoe commission schedule (≈42%)',
}
const sameInputs = (a: typeof I3_DEFAULTS, b: typeof I3_DEFAULTS) =>
  (Object.keys(a) as (keyof typeof a)[]).every((k) => Math.abs(a[k] - b[k]) < 1e-9)

function CashValueChart({ cv, saving, n, be }: { cv: ReturnType<typeof cashValuePath>; saving: number[]; n: number; be: number | null }) {
  return (
    <ChartFrame
      label={`Cash value, cumulative premiums and ordinary saving over ${n} years. Cash value at year ${n} is ${fmtAmt(cv.cash_value[n - 1])}; premiums paid ${fmtAmt(cv.premiums_paid[n - 1])}; ordinary saving ${fmtAmt(saving[n - 1])}. ${be ? `Break-even in year ${be}.` : `No break-even within ${n} years.`}`}
      height={(w) => (w < 480 ? 250 : 300)}
    >
      {(w, h) => {
        const m = { l: 62, r: 14, t: 14, b: 36 }
        const top = Math.max(saving[n - 1], cv.premiums_paid[n - 1], cv.cash_value[n - 1]) * 1.04 || 1
        const x = linear(0, n, m.l, w - m.r)
        const y = linear(0, top, h - m.b, m.t)
        const pts = (arr: number[]) => [`${x(0)},${y(0)}`, ...arr.map((v, t) => `${x(t + 1)},${y(v)}`)].join(' ')
        return (
          <>
            {niceTicks(0, top, 4).map((t) => (
              <g key={t}>
                <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                  {fmtCompact(t)}
                </text>
              </g>
            ))}
            {niceTicks(0, n, w < 480 ? 4 : 8).map((t) => (
              <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                {t}
              </text>
            ))}
            <polyline points={pts(cv.premiums_paid)} fill="none" className="stroke-ink-muted" strokeWidth={2} />
            <polyline points={pts(saving)} fill="none" className="stroke-ink" strokeDasharray="6 4" strokeWidth={2} />
            <polyline points={pts(cv.cash_value)} fill="none" className="stroke-accent" strokeWidth={2.5} />
            {be ? (
              <g>
                <line x1={x(be)} x2={x(be)} y1={m.t} y2={h - m.b} className="stroke-ink-muted" strokeDasharray="2 3" />
                <circle cx={x(be)} cy={y(cv.cash_value[be - 1])} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} />
                <text x={x(be) + 8} y={m.t + 12} className={NOTE}>
                  break-even, year {be}
                </text>
              </g>
            ) : null}
            <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
              year
            </text>
          </>
        )
      }}
    </ChartFrame>
  )
}

function SurrenderReturnChart({ irr, n }: { irr: (number | null)[]; n: number }) {
  const show = new Set([1, 5, 10, n])
  return (
    <ChartFrame label={`Annualised surrender return by year, years 1 to ${n}. Year 1: ${irr[0] === null ? 'total loss' : fmtRate(irr[0])}; year ${n}: ${irr[n - 1] === null ? 'total loss' : fmtRate(irr[n - 1])}.`} height={(w) => (w < 480 ? 170 : 190)}>
      {(w, h) => {
        const m = { l: 62, r: 14, t: 18, b: 28 }
        const vals = irr.map((v) => v ?? 0)
        const lo = Math.min(0, ...vals)
        const hi = Math.max(0.0001, ...vals)
        const y = linear(lo, hi, h - m.b, m.t)
        const slot = (w - m.l - m.r) / n
        return (
          <>
            {niceTicks(lo, hi, 3).map((t) => (
              <g key={t}>
                <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                  {fmtRate(t)}
                </text>
              </g>
            ))}
            {irr.map((v, i) => {
              const cx = m.l + slot * (i + 0.5)
              const bw = Math.max(2, slot * 0.7)
              const t = i + 1
              return (
                <g key={t}>
                  {v === null ? null : (
                    <rect x={cx - bw / 2} y={Math.min(y(v), y(0))} width={bw} height={Math.max(1, Math.abs(y(v) - y(0)))} className={v < 0 ? 'fill-ink' : 'fill-accent'} />
                  )}
                  {show.has(t) ? (
                    <>
                      <text x={cx} y={h - m.b + 14} textAnchor="middle" className={TICK}>
                        {t}
                      </text>
                      <text x={Math.min(w - m.r - 2, Math.max(m.l + 2, cx))} y={v !== null && v < 0 ? y(v) + 12 : (v === null ? y(0) - 4 : y(v) - 4)} textAnchor="middle" className="fill-ink text-[11px]">
                        {v === null ? 'total loss' : fmtRate(v)}
                      </text>
                    </>
                  ) : null}
                </g>
              )
            })}
          </>
        )
      }}
    </ChartFrame>
  )
}

function CashValueBuilder() {
  const [s, set, setS] = useSet(I3_DEFAULTS)
  const active = sameInputs(s, I3_TRADITIONAL) ? 'traditional' : sameInputs(s, I3_DONOHOE) ? 'donohoe' : 'custom'
  const cv = cashValuePath(s.pi, s.n, s.c, s.l1, s.l, s.fee)
  const n = s.n
  const saving = useMemo(() => Array.from({ length: n }, (_, t) => annuityDueFv(s.pi, s.r, t + 1)), [s.pi, s.r, n])
  const noLoad = annuityDueFv(s.pi, s.c, n)
  const cvN = cv.cash_value[n - 1]
  const gapTotal = saving[n - 1] - cvN
  const gapLoads = noLoad - cvN
  const gapRate = saving[n - 1] - noLoad
  const years = [...new Set([1, 5, 10, n].filter((t) => t <= n))].sort((a, b) => a - b)
  const be = cv.breakeven_year
  return (
    <Figure
      idPrefix="yob-cash"
      number={NUM['cash-value-builder']}
      kind="Interactive"
      title="Paying for the shelves: an illustrative cash value"
      evidence={['FORMAL MODEL']}
      note={
        <Note>
          Equation 3: V<sub>k+1</sub> = max(0, (V<sub>k</sub> + π(1 − ℓ<sub>k</sub>))(1 + c) − fee). The surrender return is the level rate g that
          grows the premiums (paid at the start of each year) to the cash value. Generic loads, not any product; ignores death benefit, guarantees,
          dividends, paid-up additions and taxes. Neither preset is a product illustration.
        </Note>
      }
    >
      <KindBadge>Illustrative model</KindBadge>
      <Toolbar>
        <Toggle
          label="Load schedule"
          value={active}
          onChange={(v) => {
            if (v === 'traditional') setS(I3_TRADITIONAL)
            else if (v === 'donohoe') setS(I3_DONOHOE)
          }}
          options={[
            { value: 'traditional', label: I3_PRESET_LABEL.traditional },
            { value: 'donohoe', label: I3_PRESET_LABEL.donohoe },
            { value: 'custom', label: 'Custom' },
          ]}
        />
        <ResetButton onClick={() => setS(I3_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <MoneyField label="Annual premium, π" value={s.pi} min={1000} max={50000} step={500} onChange={set('pi')} unit="units/yr" />
        <CountField label="Years shown, n" value={s.n} min={5} max={40} step={1} onChange={set('n')} unit="years" />
        <RateField label="Crediting rate, c" value={s.c} min={0} max={0.08} step={0.0025} onChange={set('c')} />
        <RateField label="First-year load, ℓ₁" value={s.l1} min={0} max={1} step={0.0025} onChange={set('l1')} unit="% of premium" />
        <RateField label="Later-year load, ℓ" value={s.l} min={0} max={0.3} step={0.01} onChange={set('l')} unit="% of premium" />
        <MoneyField label="Annual fee" value={s.fee} min={0} max={1000} step={10} onChange={set('fee')} unit="units/yr" />
        <RateField label="Comparison saving return, r" value={s.r} min={0} max={0.1} step={0.0025} onChange={set('r')} />
      </ControlGrid>
      <StatGrid cols={4} className="mt-6">
        <Stat label={`Cash value at year ${n}`} value={fmtAmt(cvN)} sub={`Premiums paid ${fmtAmt(cv.premiums_paid[n - 1])}`} emphasis />
        <Stat
          label="Break-even year"
          value={<span data-testid="i3-breakeven" data-state={cv.state}>{be === null ? `Not within ${n} years` : `Year ${be}`}</span>}
          sub={be === null ? 'The cash value never catches up with the premiums paid.' : 'First year the cash value is at least the premiums paid.'}
        />
        <Stat label={`Ordinary saving at r, year ${n}`} value={fmtAmt(saving[n - 1])} sub={`Same payments at ${fmtRate(s.r)}`} />
        <Stat label={`Same payments at c, no loads`} value={fmtAmt(noLoad)} sub={`Saving at ${fmtRate(s.c)}`} />
        <Stat label="Gap to ordinary saving" value={fmtAmt(gapTotal)} sub="Saving at r minus cash value" />
        <Stat label="of which loads and fees" value={fmtAmt(gapLoads)} sub="Saving at c minus cash value" />
        <Stat label="of which lower crediting rate" value={fmtAmt(gapRate)} sub="Saving at r minus saving at c" />
      </StatGrid>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[20rem] border-collapse text-sm" data-testid="i3-returns">
          <caption className="label-mono pb-2 text-left text-ink-muted">Surrender return if you leave at year t</caption>
          <thead>
            <tr className="border-b border-line-strong text-left text-ink-muted">
              <th className="py-1 pr-3 font-normal">Year</th>
              <th className="py-1 pr-3 text-right font-normal">Cash value</th>
              <th className="py-1 pr-3 text-right font-normal">Premiums paid</th>
              <th className="py-1 text-right font-normal">Return a year</th>
            </tr>
          </thead>
          <tbody>
            {years.map((t) => (
              <tr key={t} data-year={t} className="border-b border-line">
                <td className="py-1 pr-3">{t}</td>
                <td className="py-1 pr-3 text-right tabular-nums">{fmtAmt(cv.cash_value[t - 1])}</td>
                <td className="py-1 pr-3 text-right tabular-nums">{fmtAmt(cv.premiums_paid[t - 1])}</td>
                <td className="py-1 text-right tabular-nums" data-return>
                  {cv.irr[t - 1] === null ? 'total loss' : fmtRate(cv.irr[t - 1])}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-5">
        <CashValueChart cv={cv} saving={saving} n={n} be={be} />
      </div>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Cash value' },
          { swatch: lineSwatch('stroke-ink-muted'), label: 'Cumulative premiums' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Ordinary saving at r' },
        ]}
      />
      <p className="label-mono mb-1 mt-5 text-ink-muted">Surrender return by year</p>
      <SurrenderReturnChart irr={cv.irr} n={n} />
      <p className="mt-1 text-xs text-ink-faint">Dark bars are negative returns (the sign is printed on the label); copper bars are positive.</p>
    </Figure>
  )
}

/* =========================================================== I4: credit creation */

const I4_DEFAULTS = { d: 1000000, c: 0.1, k: 0.2, mode: 'bank' }

function CreditChart({ d, c, k }: { d: number; c: number; k: number }) {
  const pts = useMemo(() => Array.from({ length: 21 }, (_, j) => [j / 20, isolatedBankExpansion(d, c, j / 20).loans] as const), [d, c])
  const sys = systemExpansion(d, c).loans
  const cur = isolatedBankExpansion(d, c, k).loans
  return (
    <ChartFrame
      label={`Loans an isolated bank can grant against the share k of loans that stay in the bank, for reserve ratio ${fmtPct0(c)}. At k = ${fmtPct0(k)} loans are ${fmtAmt(cur)}; the whole-system limit is ${fmtAmt(sys)}.`}
      height={(w) => (w < 480 ? 230 : 280)}
    >
      {(w, h) => {
        const m = { l: 62, r: 14, t: 18, b: 36 }
        const top = Math.max(sys, ...pts.map((p) => p[1])) * 1.08 || 1
        const x = linear(0, 1, m.l, w - m.r)
        const y = linear(0, top, h - m.b, m.t)
        return (
          <>
            {niceTicks(0, top, 4).map((t) => (
              <g key={t}>
                <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                  {fmtCompact(t)}
                </text>
              </g>
            ))}
            {[0, 0.25, 0.5, 0.75, 1].map((t) => (
              <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                {fmtPct0(t)}
              </text>
            ))}
            <line x1={m.l} x2={w - m.r} y1={y(sys)} y2={y(sys)} className="stroke-ink" strokeDasharray="6 4" strokeWidth={1.5} />
            <text x={m.l + 6} y={y(sys) - 6} className={NOTE}>
              system limit {fmtCompact(sys)}
            </text>
            <polyline points={pts.map(([kk, v]) => `${x(kk)},${y(v)}`).join(' ')} fill="none" className="stroke-accent" strokeWidth={2.5} />
            <circle cx={x(k)} cy={y(cur)} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} />
            <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
              share of loans that stay in the bank, k
            </text>
          </>
        )
      }}
    </ChartFrame>
  )
}

function CreditCreationCalculator() {
  const [s, set, setS] = useSet(I4_DEFAULTS)
  const you = s.mode === 'you'
  const c = you ? 1 : s.c
  const iso = isolatedBankExpansion(s.d, c, s.k)
  const sys = systemExpansion(s.d, c)
  const own = personalLendingCapacity(s.d, 0)
  const lendable = s.d * (1 - c)
  const pctAbove = lendable > 0 ? iso.created / lendable : null
  const noCreation = c === 1
  const state = s.d === 0 ? 'NO_DEPOSIT' : noCreation ? 'NO_DEPOSITS_CREATED' : 'DEPOSITS_CREATED'
  return (
    <Figure
      idPrefix="yob-credit"
      number={NUM['credit-creation-calculator']}
      kind="Interactive"
      title="What a bank can do that you cannot"
      evidence={['FORMAL MODEL']}
      note={
        <Note>
          Huerta de Soto’s formulas: x = d(1 − c)/(1 − k(1 − c)); created = x − d(1 − c); whole-system limit d(1 − c)/c in loans and d/c in
          deposits. A mechanical multiplier, which Huerta de Soto himself calls illustrative: it ignores capital rules, regulation and loan demand.
          “You, as your own bank” sets c = 100%.
        </Note>
      }
    >
      <KindBadge>Identity · mechanical multiplier, illustrative inputs</KindBadge>
      <Toolbar>
        <Toggle
          label="Who is lending"
          value={s.mode}
          onChange={set('mode')}
          options={[
            { value: 'bank', label: 'A bank' },
            { value: 'you', label: 'You, as your own bank' },
          ]}
        />
        <ResetButton onClick={() => setS(I4_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <MoneyField label="Original deposit, d" value={s.d} min={0} max={10000000} step={10000} onChange={set('d')} />
        {you ? (
          <p className="self-end text-sm leading-snug text-ink-muted" data-testid="i4-you-c">
            Reserve ratio c = 100%: you hold every unit you lend, so nothing is left to lend twice.
          </p>
        ) : (
          <RateField label="Reserve ratio, c" value={s.c} min={0.01} max={1} step={0.01} onChange={set('c')} unit="%" />
        )}
        <RateField label="Loans that stay in the bank, k" value={s.k} min={0} max={1} step={0.05} onChange={set('k')} unit="%" />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        {noCreation ? (
          <Stat label="Most you can lend of your own money" value={fmtAmt(own.max_loan)} sub="You can lend what you hold, not more." emphasis />
        ) : (
          <Stat label="Isolated-bank loans x" value={fmtAmt(iso.loans)} sub="The book prints 1,097,560 (truncated) at the defaults." emphasis />
        )}
        <Stat
          label="Created beyond the lendable part"
          value={<span data-testid="i4-created">{fmtAmt(iso.created)}</span>}
          sub={noCreation ? 'created = 0: nobody keeps the use of the money you lend.' : 'x − d(1 − c): loans with no matching earlier deposit.'}
        />
        <Stat label="Above d(1 − c)" value={pctAbove === null ? '—' : `+${fmtPct1(pctAbove)}`} sub={pctAbove === null ? 'Undefined: nothing is lendable from the deposit.' : 'Created as a share of the lendable part.'} />
        <Stat label="System limit: loans" value={fmtAmt(sys.loans)} sub="d(1 − c)/c, when k → 100%" />
        <Stat label="System limit: deposits" value={fmtAmt(sys.deposits)} sub="d/c" />
        <Stat
          label="State"
          value={<span data-testid="i4-state" data-state={state}>{state === 'NO_DEPOSIT' ? 'No deposit' : noCreation ? 'No deposits created' : 'Deposits created'}</span>}
          sub={`Created per unit deposited: ${iso.multiplier_on_deposit === null ? '—' : `${(iso.created / s.d).toFixed(2)}×`}`}
        />
      </StatGrid>
      <div className="mt-5">
        <CreditChart d={s.d} c={c} k={s.k} />
      </div>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Loans x at each k' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Whole-system limit' },
          { swatch: boxSwatch('bg-accent'), label: 'Current k' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== I5: liquidity stress test */

const I5_DEFAULTS = { need: 3000, cash: 6000, pcv: 40000, ratio: 0.9, ip: 0.06, line: 10000, cr: 0.2, months: 12 }
const PREMIUM_EXAMPLE = 10000

function RunwayChart({ s, res }: { s: typeof I5_DEFAULTS; res: ReturnType<typeof liquidityRunway> }) {
  const tiers = ['Cash', 'Policy loan', 'Credit line']
  const cls = ['fill-accent', 'fill-accent/50', 'fill-ink-muted']
  return (
    <ChartFrame
      label={`Capacity in months by tier: cash ${res.months_by_tier[0].toFixed(1)}, policy loan ${res.months_by_tier[1].toFixed(1)}, credit line ${res.months_by_tier[2].toFixed(1)}; total ${res.months_covered.toFixed(1)} months against a stress of ${s.months} months.`}
      height={(w) => (w < 480 ? 120 : 120)}
    >
      {(w, h) => {
        const m = { l: 10, r: 14, t: 26, b: 34 }
        const maxM = Math.max(res.months_covered, s.months) * 1.05
        const x = linear(0, maxM, m.l, w - m.r)
        let acc = 0
        return (
          <>
            {niceTicks(0, maxM, w < 480 ? 3 : 6).map((t) => (
              <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                {t}
              </text>
            ))}
            {res.months_by_tier.map((mo, i) => {
              const x0 = x(acc)
              const bw = x(acc + mo) - x0
              acc += mo
              return (
                <g key={tiers[i]}>
                  <rect x={x0} y={m.t} width={Math.max(0, bw)} height={34} className={cls[i]} />
                  {bw > 52 ? (
                    <text x={x0 + bw / 2} y={m.t + 17} textAnchor="middle" dominantBaseline="middle" className={i === 2 ? 'fill-paper text-[12px]' : 'fill-ink text-[12px]'}>
                      {mo.toFixed(1)}
                    </text>
                  ) : null}
                </g>
              )
            })}
            <line x1={x(s.months)} x2={x(s.months)} y1={m.t - 10} y2={m.t + 44} className="stroke-ink" strokeWidth={2} strokeDasharray="4 3" />
            <text x={Math.min(x(s.months) + 4, w - m.r)} y={m.t - 12} textAnchor={x(s.months) > w - 120 ? 'end' : 'start'} className={NOTE}>
              stress: {s.months} months
            </text>
            <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
              months of shortfall covered
            </text>
          </>
        )
      }}
    </ChartFrame>
  )
}

function InterestChart({ series }: { series: number[] }) {
  const n = series.length
  return (
    <ChartFrame label={`Cumulative interest by month of the stress: ${fmtAmt(series[n - 1])} after ${n} months.`} height={() => 150}>
      {(w, h) => {
        const m = { l: 62, r: 14, t: 12, b: 30 }
        const top = Math.max(...series, 1) * 1.08
        const x = linear(1, Math.max(2, n), m.l, w - m.r)
        const y = linear(0, top, h - m.b, m.t)
        return (
          <>
            {niceTicks(0, top, 3).map((t) => (
              <g key={t}>
                <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                  {fmtCompact(t)}
                </text>
              </g>
            ))}
            {niceTicks(1, Math.max(2, n), w < 480 ? 3 : 6).map((t) => (
              <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                {t}
              </text>
            ))}
            <polyline points={series.map((v, i) => `${x(i + 1)},${y(v)}`).join(' ')} fill="none" className="stroke-accent" strokeWidth={2.5} />
            <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
              month
            </text>
          </>
        )
      }}
    </ChartFrame>
  )
}

function LiquidityStressTest() {
  const [s, set, setS] = useSet(I5_DEFAULTS)
  const res = liquidityRunway(s.need, s.cash, s.pcv, s.ratio, s.ip, s.line, s.cr, s.months)
  const series = useMemo(
    () => Array.from({ length: s.months }, (_, j) => liquidityRunway(s.need, s.cash, s.pcv, s.ratio, s.ip, s.line, s.cr, j + 1).interest_cost),
    [s.need, s.cash, s.pcv, s.ratio, s.ip, s.line, s.cr, s.months],
  )
  const drawn = res.drawn_by_tier.map((v) => fmtAmt(v)).join(' + ')
  const premiumMonths = PREMIUM_EXAMPLE / s.need
  return (
    <Figure
      idPrefix="yob-liquidity"
      number={NUM['liquidity-stress-test']}
      kind="Interactive"
      title="How long can you last? A liquidity stress test"
      evidence={['FORMAL MODEL']}
      note={
        <Note>
          Three tiers are drawn in order: cash, then a policy loan up to the lending limit, then a credit line. Capacity ÷ monthly shortfall gives
          the months covered; interest is simple, charged monthly on each tier’s drawn balance. No surrender charges, taxes or changes in policy
          values.
        </Note>
      }
    >
      <KindBadge>Illustrative model</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I5_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <MoneyField label="Monthly shortfall" value={s.need} min={500} max={20000} step={100} onChange={set('need')} unit="units/month" />
        <MoneyField label="Cash" value={s.cash} min={0} max={100000} step={500} onChange={set('cash')} />
        <MoneyField label="Policy cash value" value={s.pcv} min={0} max={500000} step={1000} onChange={set('pcv')} />
        <RateField label="Policy lending limit" value={s.ratio} min={0} max={1} step={0.05} onChange={set('ratio')} unit="%" />
        <RateField label="Policy loan rate" value={s.ip} min={0} max={0.12} step={0.0025} onChange={set('ip')} />
        <MoneyField label="Credit line" value={s.line} min={0} max={100000} step={500} onChange={set('line')} />
        <RateField label="Credit line rate" value={s.cr} min={0} max={0.3} step={0.005} onChange={set('cr')} />
        <CountField label="Stress length" value={s.months} min={1} max={36} step={1} onChange={set('months')} unit="months" />
      </ControlGrid>
      <StatGrid cols={4} className="mt-6">
        <Stat label="Months covered" value={<span data-testid="i5-months">{res.months_covered.toFixed(1)}</span>} sub="Total capacity ÷ monthly shortfall" emphasis />
        <Stat label="From cash" value={`${res.months_by_tier[0].toFixed(1)} months`} />
        <Stat label="From the policy loan" value={`${res.months_by_tier[1].toFixed(1)} months`} />
        <Stat label="From the credit line" value={`${res.months_by_tier[2].toFixed(1)} months`} />
        <Stat label={`Drawn over ${s.months} months`} value={<span data-testid="i5-drawn">{drawn}</span>} sub="Cash + policy loan + credit line" />
        <Stat label="Interest cost" value={<span data-testid="i5-interest">{fmtAmt(res.interest_cost)}</span>} sub="Simple interest over the stress" />
        <Stat
          label="Status"
          value={<span data-testid="i5-state" data-state={res.state}>{res.state}</span>}
          sub={res.state === 'COVERED' ? 'Capacity meets or exceeds the stress (equality included).' : `Short: ${fmtAmt(res.uncovered)} uncovered.`}
        />
        <Stat label="Uncovered" value={<span data-testid="i5-uncovered">{fmtAmt(res.uncovered)}</span>} sub={res.state === 'SHORT' ? 'Needed beyond all three tiers.' : 'Nothing left over.'} />
      </StatGrid>
      <p className="mt-3 text-sm text-ink-muted" data-testid="i5-premium-note">
        Premiums still fall due during the stress. With {fmtInt(PREMIUM_EXAMPLE)} a year of premiums (the Part III example), paying them from the
        reserve shortens the runway by about {premiumMonths.toFixed(1)} months.
      </p>
      <div className="mt-5">
        <RunwayChart s={s} res={res} />
      </div>
      <Legend
        items={[
          { swatch: boxSwatch('bg-accent'), label: 'Cash' },
          { swatch: boxSwatch('bg-accent/50'), label: 'Policy loan' },
          { swatch: boxSwatch('bg-ink-muted'), label: 'Credit line' },
          { swatch: lineSwatch('stroke-ink', '4 3'), label: 'Stress length' },
        ]}
      />
      <p className="label-mono mb-1 mt-5 text-ink-muted">Cumulative interest by month</p>
      <InterestChart series={series} />
    </Figure>
  )
}

/* =========================================================== I6: repay yourself (+ the spread) */

const I6_DEFAULTS = {
  panel: 'route',
  price: 30000,
  years: 5,
  i: 0.05,
  c: 0.04,
  dr: 'off',
  cl: 0.02,
  sav: 30000,
  debt: 30000,
  id: 0.09,
  rs: 0.04,
  ip: 0.05,
}

const ROUTE_STATE_WORD = { LOAN_ROUTE_RICHER: 'ROUTE A RICHER', WITHDRAW_ROUTE_RICHER: 'ROUTE B RICHER', EQUAL: 'EQUAL' } as const
const ROUTE_B_TIP =
  'Inside a participating whole-life policy, withdrawals are usually irreversible and cut the death benefit; this route is ordinary self-financing.'

function RepayChart({ price, years, i, c, cl, payment }: { price: number; years: number; i: number; c: number; cl: number; payment: number }) {
  const data = useMemo(() => {
    const A: number[] = []
    const B: number[] = []
    const I: number[] = []
    let bal = price
    let paidInterest = 0
    for (let t = 1; t <= years; t++) {
      const interest = bal * i
      paidInterest += interest
      bal = bal * (1 + i) - payment
      A.push(price * (1 + cl) ** t)
      B.push(Math.abs(c) < 1e-12 ? payment * t : (payment * ((1 + c) ** t - 1)) / c)
      I.push(paidInterest)
    }
    return { A, B, I }
  }, [price, years, i, c, cl, payment])
  return (
    <ChartFrame
      label={`Value by year. Route A, the collateral, grows to ${fmtAmt(data.A[years - 1])}; route B, the refilled account, to ${fmtAmt(data.B[years - 1])}; interest paid to the insurer on route A totals ${fmtAmt(data.I[years - 1])}.`}
      height={(w) => (w < 480 ? 240 : 290)}
    >
      {(w, h) => {
        const m = { l: 62, r: 14, t: 14, b: 36 }
        const top = Math.max(...data.A, ...data.B, ...data.I) * 1.06 || 1
        const x = linear(0, years, m.l, w - m.r)
        const y = linear(0, top, h - m.b, m.t)
        const line = (arr: number[], start: number) => [`${x(0)},${y(start)}`, ...arr.map((v, t) => `${x(t + 1)},${y(v)}`)].join(' ')
        const area = `${x(0)},${y(0)} ${data.I.map((v, t) => `${x(t + 1)},${y(v)}`).join(' ')} ${x(years)},${y(0)}`
        return (
          <>
            {niceTicks(0, top, 4).map((t) => (
              <g key={t}>
                <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                  {fmtCompact(t)}
                </text>
              </g>
            ))}
            {niceTicks(0, years, w < 480 ? 4 : 8).map((t) => (
              <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                {t}
              </text>
            ))}
            <polygon points={area} className="fill-accent/20" />
            <polyline points={line(data.A, price)} fill="none" className="stroke-accent" strokeWidth={2.5} />
            <polyline points={line(data.B, 0)} fill="none" className="stroke-ink" strokeDasharray="6 4" strokeWidth={2} />
            <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
              year
            </text>
          </>
        )
      }}
    </ChartFrame>
  )
}

function RepayYourselfCalculator() {
  const [s, set, setS] = useSet(I6_DEFAULTS)
  const dr = s.dr === 'on'
  const cl = dr ? s.cl : s.c
  const res = repayYourself(s.price, s.years, s.i, s.c, dr ? s.cl : null)
  const sp = spreadCost(s.sav, s.debt, s.id, s.rs)
  const residual = (s.ip - cl) * Math.min(s.sav, s.debt)
  const replacing = s.debt * (s.id - s.ip)
  const payment = levelPayment(s.price, s.i, s.years)
  const richer = res.state
  return (
    <Figure
      idPrefix="yob-repay"
      number={NUM['repay-yourself-calculator']}
      kind="Interactive"
      title="Paying yourself back is saving"
      evidence={['FORMAL MODEL']}
      note={
        <Note>
          Equation 6: payment = P·i/(1 − (1+i)^−n); route A ends at P(1+c<sub>ℓ</sub>)^T; route B ends at payment·((1+c)^T − 1)/c. Equation 7:
          annual spread cost = (i − r)·min(S, D). Certain rates; identical payments on both routes; no taxes or fees.
        </Note>
      }
    >
      <KindBadge>Illustrative model</KindBadge>
      <Toolbar>
        <Toggle
          label="Panel"
          value={s.panel}
          onChange={set('panel')}
          options={[
            { value: 'route', label: 'Route comparison' },
            { value: 'spread', label: 'The spread' },
          ]}
        />
        <Toggle
          label="Crediting on the loaned part differs (direct recognition)"
          value={s.dr}
          onChange={set('dr')}
          options={[
            { value: 'off', label: 'Crediting unchanged by the loan' },
            { value: 'on', label: 'Crediting on the loaned part differs (direct recognition)' },
          ]}
        />
        <ResetButton onClick={() => setS(I6_DEFAULTS)} />
      </Toolbar>
      {s.panel === 'route' ? (
        <>
          <ControlGrid max={3}>
            <MoneyField label="Amount used, P" value={s.price} min={1000} max={200000} step={500} onChange={set('price')} />
            <CountField label="Years, n" value={s.years} min={1} max={30} step={1} onChange={set('years')} unit="years" />
            <RateField label="Policy loan rate, i" value={s.i} min={0} max={0.12} step={0.0025} onChange={set('i')} />
            <RateField label="Crediting rate, c" value={s.c} min={0} max={0.08} step={0.0025} onChange={set('c')} />
            {dr ? <RateField label="Crediting on the loaned part, c_ℓ" value={s.cl} min={0} max={0.08} step={0.0025} onChange={set('cl')} /> : null}
          </ControlGrid>
          <StatGrid cols={3} className="mt-6">
            <Stat label="Annual payment" value={fmtAmt(res.payment)} sub="Level payment, both routes" />
            <Stat label="Route A: policy loan, repaid" value={fmtAmt(res.end_value_loan_route)} sub={`End value after ${s.years} years: the collateral kept growing`} />
            <Stat label="Route B: pay from ordinary savings and refill the account" value={fmtAmt(res.end_value_withdraw_route)} sub="End value of the refilled payments" />
            <Stat label="Difference A − B" value={fmtAmt(res.difference)} sub="Positive: the loan route ends richer" />
            <Stat label="Interest paid to the insurer (route A)" value={fmtAmt(res.total_interest)} sub="Payment × n − P" />
            <Stat label="State" value={<span data-testid="i6-state" data-state={richer}>{ROUTE_STATE_WORD[richer]}</span>} sub={richer === 'EQUAL' ? 'The loan rate equals the crediting rate: the routes are identical.' : richer === 'LOAN_ROUTE_RICHER' ? 'The loan rate is below the crediting rate.' : 'The loan rate is above the crediting rate.'} emphasis />
          </StatGrid>
          <p className="mt-3 text-sm text-ink-muted" data-testid="i6-route-b-note">
            {ROUTE_B_TIP}
          </p>
          <div className="mt-5">
            <RepayChart price={s.price} years={s.years} i={s.i} c={s.c} cl={cl} payment={payment} />
          </div>
          <Legend
            items={[
              { swatch: lineSwatch('stroke-accent'), label: 'Route A: collateral growing' },
              { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Route B: refilled payments growing' },
              { swatch: boxSwatch('bg-accent/20'), label: 'Cumulative interest paid on route A' },
            ]}
          />
        </>
      ) : (
        <>
          <ControlGrid max={3}>
            <MoneyField label="Savings, S" value={s.sav} min={0} max={200000} step={1000} onChange={set('sav')} />
            <MoneyField label="Debt, D" value={s.debt} min={0} max={200000} step={1000} onChange={set('debt')} />
            <RateField label="Debt rate, i" value={s.id} min={0} max={0.3} step={0.0025} onChange={set('id')} />
            <RateField label="Savings return, r" value={s.rs} min={0} max={0.1} step={0.0025} onChange={set('rs')} />
            <RateField label="Policy loan rate (for the comparison)" value={s.ip} min={0} max={0.12} step={0.0025} onChange={set('ip')} />
            <RateField label="Crediting rate, c" value={s.c} min={0} max={0.08} step={0.0025} onChange={set('c')} />
            {dr ? <RateField label="Crediting on the loaned part, c_ℓ" value={s.cl} min={0} max={0.08} step={0.0025} onChange={set('cl')} /> : null}
          </ControlGrid>
          <StatGrid cols={3} className="mt-6">
            <Stat label="Overlap" value={fmtAmt(sp.overlap)} sub="min(savings, debt)" />
            <Stat label="Interest bill per year" value={fmtAmt(sp.interest_bill)} sub="i × D" />
            <Stat label="Spread cost per year" value={<span data-testid="i6-spread-cost">{sp.state === 'NO_SPREAD' ? 'None' : fmtAmt(sp.annual_spread_cost)}</span>} sub="(i − r) × overlap" emphasis />
            <Stat label="Share of the bill" value={sp.spread_share_of_interest === null || sp.state === 'NO_SPREAD' ? '—' : fmtPct1(sp.spread_share_of_interest)} sub="Spread ÷ interest bill" />
            <Stat
              label="State"
              value={<span data-testid="i6-spread-state" data-state={sp.state}>{word(sp.state)}</span>}
              sub={
                sp.state === 'SPREAD_COST'
                  ? 'The debt costs more than the savings earn.'
                  : sp.state === 'NO_SPREAD'
                    ? 'The debt rate is not above the savings return.'
                    : 'You do not hold savings and debt at the same time.'
              }
            />
            <Stat
              label="Spread still paid on a policy loan"
              value={<span data-testid="i6-residual">{fmtAmt(residual)}</span>}
              sub={`(i_p − c_ℓ)·min(S, D), with c_ℓ = ${fmtRate(cl)}${residual < 0 ? '; negative: the loan rate is below the crediting rate' : ''}`}
            />
          </StatGrid>
          <p className="mt-4 text-sm leading-relaxed text-ink" data-testid="i6-saving" aria-live="polite">
            {sp.state === 'SPREAD_COST'
              ? `Saving from repaying: ${fmtAmt(sp.annual_spread_cost)} a year.`
              : sp.state === 'NO_SPREAD'
                ? `Saving from repaying: none (keeping the savings earns ${s.rs - s.id > 1e-12 ? `${((s.rs - s.id) * 100).toFixed(2)} percentage points a year more` : 'the same'}).`
                : 'Saving from repaying: none (savings and debt do not overlap).'}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted" data-testid="i6-replacing">
            {replacing > 1e-9
              ? `Replacing the ${fmtRate(s.id)} debt with a ${fmtRate(s.ip)} policy loan saves ${fmtAmt(replacing)} a year.`
              : `A ${fmtRate(s.ip)} policy loan would not be cheaper than the ${fmtRate(s.id)} debt.`}
          </p>
        </>
      )}
    </Figure>
  )
}

/* =========================================================== F5: savings gap decomposition (static) */

function SavingsGapDecomposition() {
  const n = 20
  const fv6 = annuityDueFv(10000, 0.06, n)
  const fv4 = annuityDueFv(10000, 0.04, n)
  const cv = cashValuePath(10000, n, 0.04, 0.9, 0.05, 0).cash_value[n - 1]
  const rows = [
    { label: 'Ordinary saving at 6%', from: 0, to: fv6, total: true },
    { label: 'Lower crediting rate', from: fv4, to: fv6, delta: fv4 - fv6 },
    { label: 'Saving at 4%, no loads', from: 0, to: fv4, total: true },
    { label: 'Loads', from: cv, to: fv4, delta: cv - fv4 },
    { label: 'Cash value after 20 years', from: 0, to: cv, total: true, accent: true },
  ]
  const alt = `Waterfall over ${n} years of 10,000 a year: ordinary saving at 6 percent ${fmtAmt(fv6)}; minus ${fmtAmt(fv6 - fv4)} for the lower crediting rate gives ${fmtAmt(fv4)}; minus ${fmtAmt(fv4 - cv)} for loads gives a cash value of ${fmtAmt(cv)}.`
  return (
    <Figure
      idPrefix="yob-gap"
      number={NUM['savings-gap-decomposition']}
      title="Where the twenty-year gap comes from: a lower rate, then the loads"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note={
        <>
          Same payments of 10,000 a year (paid at the start of each year), illustrative inputs: 6% ordinary saving, 4% crediting, 90% first-year
          load, 5% later load. Before counting the death benefit, guarantees and taxes, which this chart excludes.
        </>
      }
    >
      <KindBadge>Illustrative model</KindBadge>
      <ChartFrame label={alt} height={() => rows.length * 52 + 30}>
        {(w, h) => {
          const m = { l: 8, r: 12, t: 6, b: 24 }
          const x = linear(0, fv6 * 1.08, m.l, w - m.r)
          return (
            <>
              {niceTicks(0, fv6, 5).map((t) => (
                <g key={t}>
                  <line x1={x(t)} x2={x(t)} y1={m.t} y2={h - m.b} className="stroke-line" strokeWidth={1} />
                  <text x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                    {fmtCompact(t)}
                  </text>
                </g>
              ))}
              {rows.map((r, i) => {
                const top = m.t + i * 52
                const x0 = x(Math.min(r.from, r.to))
                const x1 = x(Math.max(r.from, r.to))
                const value = r.total ? fmtAmt(r.to) : `−${fmtAmt(Math.abs(r.delta ?? 0))}`
                const inside = x1 - x0 > 110
                return (
                  <g key={r.label}>
                    <text x={m.l} y={top + 14} className="fill-ink-muted text-[12px]">
                      {r.label}
                    </text>
                    <rect x={x0} y={top + 20} width={Math.max(2, x1 - x0)} height={22} rx={2} className={r.total ? (r.accent ? 'fill-accent' : 'fill-accent/45') : 'fill-ink-muted'} />
                    <text
                      x={inside ? x1 - 6 : x1 + 6}
                      y={top + 31}
                      textAnchor={inside ? 'end' : 'start'}
                      dominantBaseline="middle"
                      className={inside && (r.accent || !r.total) ? 'fill-paper text-[12px]' : 'fill-ink text-[12px]'}
                    >
                      {value}
                    </text>
                  </g>
                )
              })}
            </>
          )
        }}
      </ChartFrame>
      <p className="mt-3 text-sm text-ink-muted">
        389,927 − 80,235 (lower crediting rate) = 309,692; − 34,109 (loads) = 275,583.
      </p>
    </Figure>
  )
}

/* =========================================================== F6: lapse history timeline (static, source data) */

type LapseEvent = { year: number; event: string; source: string }
const LAPSE_EVENTS = (graphData as unknown as { lapse_history_SOURCE_DATA: LapseEvent[] }).lapse_history_SOURCE_DATA

function LapseHistoryTimeline() {
  return (
    <Figure
      idPrefix="yob-lapse"
      number={NUM['lapse-history-timeline']}
      title="Six dated events in the history of policy values and loans"
      evidence={['PRACTITIONER']}
      note={
        <>
          Source data: events as reported by the authors named under each date (evidence references in brackets). Spacing is by order, not to
          scale. Historical accounts from secondary sources; not a measure of how often policies lapse today.
        </>
      }
    >
      <KindBadge>Source data</KindBadge>
      <div className="@container">
        <ol
          className="relative m-0 list-none p-0 pl-6 @min-[46rem]:grid @min-[46rem]:grid-cols-6 @min-[46rem]:gap-4 @min-[46rem]:pl-0 @min-[46rem]:pt-6"
          aria-label="Timeline of six events, 1852 to the 1920s"
        >
          <span aria-hidden="true" className="absolute bottom-2 left-[0.45rem] top-2 w-px bg-line-strong @min-[46rem]:bottom-auto @min-[46rem]:left-0 @min-[46rem]:right-0 @min-[46rem]:top-[0.45rem] @min-[46rem]:h-px @min-[46rem]:w-auto" />
          {LAPSE_EVENTS.map((e) => {
            const [author, ids] = e.source.split(/ (?=E\d)/)
            return (
              <li key={e.year} className="relative mb-6 last:mb-0 @min-[46rem]:mb-0" data-year={e.year}>
                <svg aria-hidden="true" width="14" height="14" className="absolute -left-[1.6rem] top-1 @min-[46rem]:-top-6 @min-[46rem]:left-0">
                  <circle cx="7" cy="7" r="5.5" className="fill-accent stroke-paper" strokeWidth={1.5} />
                </svg>
                <p className="font-serif text-xl leading-none text-ink">{e.year === 1920 ? '1920s' : e.year}</p>
                <p className="mt-1.5 text-sm leading-snug text-ink">{e.event}</p>
                <p className="label-mono mt-1.5 text-ink-muted">
                  {author}
                  {ids ? ` [${ids}]` : ''}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </Figure>
  )
}

/* =========================================================== cover */

export function YourOwnBankCover() {
  const W = 960
  const H = 400
  const cx = 360
  const cy = 200
  const bolts = Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2)
  const arc = (r: number, a0: number, a1: number) => {
    const p = (a: number) => `${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`
    return `M ${p(a0)} A ${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}`
  }
  return (
    <figure className="mb-10">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="yob-cover-desc" className="block h-auto w-full rounded-sm border border-line bg-paper">
        <desc id="yob-cover-desc">An open round vault door with an empty interior.</desc>
        {/* frame: concentric rings */}
        <circle cx={cx} cy={cy} r={172} fill="none" className="stroke-ink" strokeWidth={3} />
        <circle cx={cx} cy={cy} r={150} fill="none" className="stroke-line-strong" strokeWidth={14} />
        {bolts.map((a, i) => (
          <circle key={i} cx={cx + 161 * Math.cos(a)} cy={cy + 161 * Math.sin(a)} r={3.2} className="fill-paper stroke-ink" strokeWidth={1.2} />
        ))}
        <circle cx={cx} cy={cy} r={138} fill="none" className="stroke-ink" strokeWidth={2.5} />
        {/* empty interior, drawn as arcs that stop short of closing */}
        <path d={arc(112, 0.35, 2.55)} fill="none" className="stroke-ink-muted" strokeWidth={2} />
        <path d={arc(112, 3.0, 5.7)} fill="none" className="stroke-ink-muted" strokeWidth={2} />
        <path d={arc(86, 0.9, 3.4)} fill="none" className="stroke-line-strong" strokeWidth={2} strokeDasharray="3 7" />
        <path d={arc(86, 3.9, 6.1)} fill="none" className="stroke-line-strong" strokeWidth={2} strokeDasharray="3 7" />
        <path d={arc(58, 0.2, 2.9)} fill="none" className="stroke-line" strokeWidth={2} />
        <path d={arc(58, 3.4, 6.0)} fill="none" className="stroke-line" strokeWidth={2} />
        {/* the swung-open door leaf, seen edge-on to the right */}
        <path d={`M ${cx + 172} ${cy - 150} Q ${cx + 262} ${cy - 120} ${cx + 262} ${cy} Q ${cx + 262} ${cy + 120} ${cx + 172} ${cy + 150}`} fill="none" className="stroke-ink" strokeWidth={3} />
        <path d={`M ${cx + 172} ${cy - 150} Q ${cx + 232} ${cy - 118} ${cx + 232} ${cy} Q ${cx + 232} ${cy + 118} ${cx + 172} ${cy + 150}`} className="fill-accent-soft stroke-accent" strokeWidth={2} />
        {/* keyhole on the open leaf */}
        <circle cx={cx + 212} cy={cy - 6} r={9} className="fill-paper stroke-accent" strokeWidth={2} />
        <path d={`M ${cx + 212} ${cy + 2} L ${cx + 207} ${cy + 24} L ${cx + 217} ${cy + 24} Z`} className="fill-paper stroke-accent" strokeWidth={2} strokeLinejoin="round" />
        {/* title block */}
        <text x={640} y={168} className="fill-ink font-serif" fontSize={40}>
          Your own bank
        </text>
        <text x={640} y={206} className="fill-ink-muted" fontSize={18}>
          A container, not a source
        </text>
        <line x1={640} x2={900} y1={228} y2={228} className="stroke-accent" strokeWidth={3} strokeLinecap="round" />
      </svg>
      <figcaption className="mt-2 text-sm text-ink-faint">Cover: a bank is a container for money, not a source of it.</figcaption>
    </figure>
  )
}

/* =========================================================== dispatch */

export function YourOwnBankVisual({ id }: { id: string }) {
  switch (id) {
    case 'own-bank-balance-sheet-diagram':
      return <OwnBankBalanceSheetDiagram />
    case 'finance-everything-calculator':
      return <FinanceEverythingCalculator />
    case 'policy-loan-clock':
      return <PolicyLoanClock />
    case 'cash-value-builder':
      return <CashValueBuilder />
    case 'savings-gap-decomposition':
      return <SavingsGapDecomposition />
    case 'lapse-history-timeline':
      return <LapseHistoryTimeline />
    case 'credit-creation-calculator':
      return <CreditCreationCalculator />
    case 'liquidity-stress-test':
      return <LiquidityStressTest />
    case 'repay-yourself-calculator':
      return <RepayYourselfCalculator />
    default:
      return null
  }
}
