import { describe, expect, it } from 'vitest'
import { fireEvent, render, within } from '@testing-library/react'
import { WhyPeopleBuyCover, WhyPeopleBuyVisual } from '../why-people-buy-visuals'
import { WHY_PEOPLE_BUY_FIGURE_NUMBERS as NUM, WHY_PEOPLE_BUY_VISUALS } from '../why-people-buy-visual-ids'

/**
 * Acceptance values come from the private interactive-spec.md, which in turn come from the Python
 * reference model's numbers.json (Article 04). Defaults must reproduce the article's worked examples.
 */

const fig = (id: string) => document.querySelector(`figure[data-figure-number="${NUM[id]}"]`) as HTMLElement
const has = (el: HTMLElement, text: string | RegExp) => expect(within(el).getAllByText(text).length).toBeGreaterThan(0)
const statValue = (el: HTMLElement, label: string | RegExp) => {
  const l = within(el).getAllByText(label).find((n) => n.classList.contains('label-mono')) as HTMLElement
  return (l.nextElementSibling as HTMLElement).textContent ?? ''
}
const field = (el: HTMLElement, label: string) => within(el).getByLabelText(label) as HTMLInputElement
/** Real typing: change (sets the draft) then blur (commits: clamp, snap, or revert). */
const type = (input: HTMLInputElement, value: string) => {
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const press = (el: HTMLElement, name: RegExp | string) => fireEvent.click(within(el).getByRole('button', { name }))

describe('why-people-buy visuals (Article 04)', () => {
  it('renders all 9 ids, in order, with numbered captions and no NaN/undefined/Infinity', () => {
    expect(WHY_PEOPLE_BUY_VISUALS).toHaveLength(9)
    for (const id of WHY_PEOPLE_BUY_VISUALS) {
      const { container, unmount } = render(<WhyPeopleBuyVisual id={id} />)
      expect(container.querySelector('figcaption')?.textContent).toMatch(new RegExp(`(Figure|Interactive) ${NUM[id]}`))
      expect(container.textContent).not.toMatch(/NaN|undefined|Infinity/)
      unmount()
    }
  })

  it('every interactive states that its inputs are illustrative; Strong data is labelled source data', () => {
    for (const id of ['purchase-decision-calculator', 'acquisition-cost-calculator', 'customer-value-explorer', 'honest-vs-pressure-comparator', 'sales-report-trap-simulator']) {
      const { container, unmount } = render(<WhyPeopleBuyVisual id={id} />)
      expect(container.textContent).toMatch(/illustrative inputs — not measured sales statistics/)
      unmount()
    }
    const { container } = render(<WhyPeopleBuyVisual id="strong-recruiting-funnel" />)
    expect(container.textContent).toMatch(/Source data/)
    expect(container.textContent).toMatch(/not a customer funnel/)
  })

  it('cover renders an SVG with a description and no NaN', () => {
    const { container } = render(<WhyPeopleBuyCover />)
    expect(container.querySelector('svg desc')).toBeTruthy()
    expect(container.textContent).not.toMatch(/NaN|undefined/)
  })

  it('I1 purchase decision: defaults, money-back guarantee, undefined reservation price, invalid input, reset', () => {
    render(<WhyPeopleBuyVisual id="purchase-decision-calculator" />)
    const f = fig('purchase-decision-calculator')
    expect(statValue(f, 'Expected surplus S')).toBe('−$14.00')
    expect(within(f).getByTestId('i1-decision').dataset.decision).toBe('DECLINE')
    expect(statValue(f, 'Reservation price p*')).toBe('$76.00')
    type(field(f, 'Refund if dissatisfied (g) (%)'), '100')
    expect(statValue(f, 'Expected surplus S')).toBe('+$16.00')
    expect(within(f).getByTestId('i1-decision').dataset.decision).toBe('BUY')
    expect(statValue(f, 'Reservation price p*')).toBe('$116.67')
    type(field(f, 'Belief the goods will satisfy (q) (%)'), '0')
    // R2 (M2): q = 0 and g = 1 -> price cancels out; V₀ $10 < hassle $15 -> declines at every price
    expect(statValue(f, 'Reservation price p*')).toBe('None')
    expect(within(f).getByTestId('i1-pstar').dataset.status).toBe('PRICE_INDEPENDENT_DECLINE')
    type(field(f, 'Value if not (V₀) ($)'), '20')
    expect(within(f).getByTestId('i1-pstar').dataset.status).toBe('PRICE_INDEPENDENT_BUY')
    expect(statValue(f, 'Reservation price p*')).toBe('Any price')
    expect(within(f).getByTestId('i1-decision').dataset.decision).toBe('BUY')
    type(field(f, 'Value if not (V₀) ($)'), '15')
    expect(within(f).getByTestId('i1-pstar').dataset.status).toBe('PRICE_INDEPENDENT_INDIFFERENT')
    expect(within(f).getByTestId('i1-decision').dataset.decision).toBe('INDIFFERENT')
    // g = 50%: D = 0.5 > 0. V₀ = hassle -> N = 0 (ZERO); V₀ below hassle -> no acceptable price (not $0)
    type(field(f, 'Refund if dissatisfied (g) (%)'), '50')
    expect(within(f).getByTestId('i1-pstar').dataset.status).toBe('ZERO')
    expect(statValue(f, 'Reservation price p*')).toBe('$0.00')
    type(field(f, 'Value if not (V₀) ($)'), '10')
    expect(within(f).getByTestId('i1-pstar').dataset.status).toBe('NO_ACCEPTABLE_PRICE')
    expect(statValue(f, 'Reservation price p*')).toBe('None')
    expect(within(f).getByTestId('i1-decision').dataset.decision).toBe('DECLINE')
    // g = 0: the hassle has no effect (h_eff = 0); p* = V₀ = $10 whatever h is
    type(field(f, 'Refund if dissatisfied (g) (%)'), '0')
    expect(statValue(f, 'Reservation price p*')).toBe('$10.00')
    type(field(f, 'Hassle of claiming the refund (h) ($)'), '200')
    expect(statValue(f, 'Reservation price p*')).toBe('$10.00')
    // invalid typed input reverts, out-of-range clamps
    type(field(f, 'Price (p) ($)'), 'abc')
    expect(field(f, 'Price (p) ($)').value).toBe('90')
    type(field(f, 'Price (p) ($)'), '5000')
    expect(field(f, 'Price (p) ($)').value).toBe('1,000')
    press(f, 'Reset to defaults')
    expect(statValue(f, 'Expected surplus S')).toBe('−$14.00')
    // trusted-store comparison shows the $109 reservation price
    press(f, /Compare: trusted store/)
    expect(statValue(f, 'Trusted store p* (q = 90%)')).toBe('$109.00')
  })

  it('I2 funnel: Strong preset reproduces the article table; custom edit; preset restore; zero stage', () => {
    render(<WhyPeopleBuyVisual id="funnel-leverage-simulator" />)
    const f = fig('funnel-leverage-simulator')
    expect(statValue(f, 'Overall conversion R')).toBe('0.726%')
    expect(statValue(f, 'Final count')).toBe('87')
    expect(statValue(f, 'Best stage for +1 pts')).toBe('Hired')
    const rows = within(f).getAllByRole('row').slice(1).map((r) => Array.from(r.querySelectorAll('td')).map((td) => td.textContent))
    expect(rows.map((r) => r[2])).toEqual(['+2.2%', '+1.4%', '+7.6%', '+2.0%', '+2.9%'])
    expect(rows.map((r) => r[3])).toEqual(['1.9', '1.2', '6.6', '1.8', '2.5'])
    type(field(f, 'Hired (r3) (%)'), '0')
    expect(statValue(f, 'Overall conversion R')).toBe('0.000%')
    has(f, /R = 0/)
    expect(within(f).getByRole('button', { name: 'Custom' }).getAttribute('aria-pressed')).toBe('true')
    press(f, 'Strong 1925 recruiting funnel')
    expect(statValue(f, 'Final count')).toBe('87')
  })

  it('I3 acquisition cost: defaults, losing campaign, "Never" state', () => {
    render(<WhyPeopleBuyVisual id="acquisition-cost-calculator" />)
    const f = fig('acquisition-cost-calculator')
    expect(statValue(f, 'CAC')).toBe('$250.00')
    expect(statValue(f, 'Purchases to repay CAC')).toBe('2.50')
    expect(statValue(f, 'CAC repaid by the first sale')).toBe('40%')
    expect(statValue(f, 'Break-even reach N*')).toBe('100,000')
    expect(statValue(f, 'Expected profit at N')).toBe('+$3,000.00')
    type(field(f, 'Reach (N) (people)'), '50000')
    expect(statValue(f, 'Expected profit at N')).toBe('−$1,000.00')
    type(field(f, 'Reach (N) (people)'), '1000000')
    type(field(f, 'Response rate (%)'), '20')
    type(field(f, 'Margin per sale ($)'), '1000')
    expect(statValue(f, 'Expected profit at N')).toBe('+$200M') // 199,998,000 compact above $1M so the card never overflows
    press(f, 'Reset to defaults')
    type(field(f, 'Cost per reader ($)'), '0.02')
    expect(statValue(f, 'Break-even reach N*')).toBe('Never')
  })

  it('I4 customer value: defaults, low retention, transient customer', () => {
    render(<WhyPeopleBuyVisual id="customer-value-explorer" />)
    const f = fig('customer-value-explorer')
    expect(statValue(f, 'Customer value (LTV)')).toBe('$284.21')
    expect(statValue(f, 'Expected purchases')).toBe('3.33')
    expect(statValue(f, 'Value after the first sale')).toBe('64.8%')
    expect(statValue(f, 'LTV − CAC')).toBe('+$34.21')
    type(field(f, 'Retention per period (r) (%)'), '30')
    expect(statValue(f, 'Customer value (LTV)')).toBe('$138.46')
    expect(statValue(f, 'LTV − CAC')).toBe('−$111.54')
    type(field(f, 'Retention per period (r) (%)'), '0')
    expect(statValue(f, 'Customer value (LTV)')).toBe('$100.00')
    type(field(f, 'Retention per period (r) (%)'), '100')
    expect(field(f, 'Retention per period (r) (%)').value).toBe('99') // clamped: r = 1 unreachable
  })

  it('I5 honest vs pressure: worked example, transient (Brisco) case, exact break-even tie, equal inputs tie', () => {
    render(<WhyPeopleBuyVisual id="honest-vs-pressure-comparator" />)
    const f = fig('honest-vs-pressure-comparator')
    expect(statValue(f, 'Honest, per prospect (Wₕ)')).toBe('$55.71')
    expect(statValue(f, 'Pressure, per prospect (Wₚ)')).toBe('$33.23')
    expect(statValue(f, 'Pressure advantage A')).toBe('1.22×')
    expect(within(f).getByTestId('i5-threshold').textContent).toMatch(/^44\.3% · Honest selling is strictly better if its retention exceeds 44\.3%; equal at exactly that value/)
    expect(within(f).getByTestId('i5-regime').dataset.regime).toBe('HONEST')
    press(f, 'Set honest retention to break-even')
    expect(within(f).getByTestId('i5-regime').dataset.regime).toBe('TIE')
    press(f, 'Reset to defaults')
    press(f, 'Transient trade (no repeat purchases)')
    expect(statValue(f, 'Honest, per prospect (Wₕ)')).toBe('$19.60')
    expect(statValue(f, 'Pressure, per prospect (Wₚ)')).toBe('$24.00')
    expect(within(f).getByTestId('i5-regime').dataset.regime).toBe('PRESSURE')
    press(f, 'Repeat trade')
    // never-honest region: huge pressure advantage with discounting
    type(field(f, 'Conversion (cₕ) (%)'), '1')
    type(field(f, 'Cancellation (kₚ) (%)'), '0')
    type(field(f, 'Conversion (cₚ) (%)'), '100')
    expect(within(f).getByTestId('i5-threshold').textContent).toMatch(/No attainable retention rate can make honest selling pay here/)
  })

  it('I6 sales-report trap: crossover month 4, quarterly leader is pressure, 24-month totals', () => {
    render(<WhyPeopleBuyVisual id="sales-report-trap-simulator" />)
    const f = fig('sales-report-trap-simulator')
    expect(within(f).getByTestId('i6-crossover').textContent).toBe('Month 4')
    expect(statValue(f, 'Leader at the first quarterly report')).toBe('Pressure')
    has(f, 'Month 3: $5,557 vs $5,824')
    expect(statValue(f, 'Cumulative at month 24')).toBe('$26,212 vs $11,655')
    press(f, 'Annual')
    expect(statValue(f, 'Leader at the first yearly report')).toBe('Honest')
    type(field(f, 'Monthly retention (rₕ) (%)'), '0')
    expect(within(f).getByTestId('i6-crossover').textContent).toBe('Honest never catches up within 24 months')
  })
})
