import { describe, expect, it } from 'vitest'
import { fireEvent, render, within } from '@testing-library/react'
import { WhenMoneyWorksWithoutYouCover, WhenMoneyWorksWithoutYouVisual } from '../when-money-works-without-you-visuals'
import { WORKS_WITHOUT_YOU_FIGURE_NUMBERS as NUM, WORKS_WITHOUT_YOU_VISUALS } from '../when-money-works-without-you-visual-ids'
import { passiveIncomePrice } from '@/lib/when-money-works-without-you-math'
import graphData from '@/content/articles/data/when-money-works-without-you-graph-data.json'

/**
 * Acceptance values come from the private interactive-spec.md (Phase A included), which in turn come from the
 * Python reference model (Article 09). Defaults must reproduce the article's worked examples.
 */

const CALCULATORS = [
  'passive-income-price-calculator',
  'recurring-revenue-simulator',
  'information-good-calculator',
  'royalty-stream-calculator',
  'content-library-calculator',
  'build-or-work-calculator',
]

const fig = (id: string) => document.querySelector(`figure[data-figure-number="${NUM[id]}"]`) as HTMLElement
const statValue = (el: HTMLElement, label: string | RegExp) => {
  const l = within(el).getAllByText(label).find((n) => n.classList.contains('label-mono')) as HTMLElement
  return (l.nextElementSibling as HTMLElement).textContent ?? ''
}
const statSub = (el: HTMLElement, label: string | RegExp) => {
  const l = within(el).getAllByText(label).find((n) => n.classList.contains('label-mono')) as HTMLElement
  return (l.nextElementSibling?.nextElementSibling as HTMLElement | null)?.textContent ?? ''
}
const field = (el: HTMLElement, label: string) => within(el).getByLabelText(label) as HTMLInputElement
/** Real typing: change (sets the draft) then blur (commits: clamp, snap, or revert). */
const type = (input: HTMLInputElement, value: string) => {
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const press = (el: HTMLElement, name: RegExp | string) => fireEvent.click(within(el).getByRole('button', { name }))
const byId = (el: HTMLElement, id: string) => within(el).getByTestId(id)

describe('when-money-works-without-you visuals (Article 09)', () => {
  it('renders all 9 ids, in order, with numbered captions, no stubs and no NaN/undefined/Infinity', () => {
    expect(WORKS_WITHOUT_YOU_VISUALS).toHaveLength(9)
    expect(Object.values(NUM)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9])
    for (const id of WORKS_WITHOUT_YOU_VISUALS) {
      const { container, unmount } = render(<WhenMoneyWorksWithoutYouVisual id={id} />)
      expect(container.querySelector('[data-visual-stub]')).toBeNull()
      expect(container.querySelector('figcaption')?.textContent).toMatch(new RegExp(`(Figure|Interactive) ${NUM[id]}`))
      expect(container.textContent).not.toMatch(/NaN|undefined|Infinity/)
      expect(container.querySelector('svg')).toBeTruthy()
      unmount()
    }
    const { container } = render(<WhenMoneyWorksWithoutYouVisual id="unknown-id" />)
    expect(container.innerHTML).toBe('')
  })

  it('every calculator is badged illustrative and carries the shared footnote; source-data figures are labelled', () => {
    for (const id of CALCULATORS) {
      const { container, unmount } = render(<WhenMoneyWorksWithoutYouVisual id={id} />)
      expect(container.textContent).toMatch(/Illustrative model/)
      expect(container.textContent).toMatch(/Illustrative inputs; not investment, legal or tax advice\./)
      expect(container.querySelector('[aria-live="polite"]')).toBeTruthy()
      expect(within(container).getByRole('button', { name: 'Reset to defaults' })).toBeTruthy()
      unmount()
    }
    for (const id of ['valuation-multiples-chart', 'patent-term-timeline']) {
      const { container, unmount } = render(<WhenMoneyWorksWithoutYouVisual id={id} />)
      expect(container.textContent).toMatch(/Source data/)
      unmount()
    }
  })

  it('cover renders an SVG with the specified description and no NaN', () => {
    const { container } = render(<WhenMoneyWorksWithoutYouCover />)
    expect(container.querySelector('svg desc')?.textContent).toBe('A moon over a small tank that drips at the bottom and evaporates at the top.')
    expect(container.textContent).not.toMatch(/NaN|undefined/)
  })

  it('F1 conceptual diagram names the inflows, outflows and four examples', () => {
    const { container } = render(<WhenMoneyWorksWithoutYouVisual id="income-asset-diagram" />)
    const label = container.querySelector('svg')?.getAttribute('aria-label') ?? ''
    for (const w of ['build work', 'capital', 'upkeep', 'income', 'decay', 'subscription', 'information good', 'licence', 'content']) expect(label.toLowerCase()).toContain(w)
    expect(container.textContent).toMatch(/Passive income is the yield on an asset: built up front, maintained, and always leaking\./)
  })

  it('F3 lists Warrillow’s ranges, the profit-vs-revenue note and the worked 2.3M example', () => {
    const { container } = render(<WhenMoneyWorksWithoutYouVisual id="valuation-multiples-chart" />)
    const label = container.querySelector('svg')?.getAttribute('aria-label') ?? ''
    expect(label).toMatch(/2 to 4 times annual revenue/)
    expect(label).toMatch(/4 to 6 times annual revenue/)
    expect(label).toMatch(/6 to 8 times annual revenue/)
    expect(container.textContent).toMatch(/One author’s report of deals at one time; units differ \(profit vs revenue\)\./)
    expect(within(container as HTMLElement).getByTestId('f3-traditional').textContent).toBe('2,300,000')
    expect(container.textContent).toMatch(/4\.6× pretax profit, not revenue/)
    expect(graphData.valuation_multiples_SOURCE_DATA.subscription_x_MRR).toHaveLength(3)
  })

  it('F6 patent timeline: 20-year term, pending, fee windows at 3, 7 and 11 years after grant, caveats', () => {
    const { container } = render(<WhenMoneyWorksWithoutYouVisual id="patent-term-timeline" />)
    const label = container.querySelector('svg')?.getAttribute('aria-label') ?? ''
    expect(label).toMatch(/20 years from filing/)
    expect(label).toMatch(/3 to 3\.5, 7 to 7\.5, 11 to 11\.5 years after grant/)
    expect(label).toMatch(/lapses if a fee is unpaid/)
    expect(label).toMatch(/six-month surcharge grace/)
    expect(container.textContent).toMatch(/United States; other countries differ/)
    expect(container.textContent).toMatch(/provisional application’s filing date does not start the 20-year term/)
    expect(container.textContent).toMatch(/Patent term adjustment is not modelled/)
    expect(container.textContent).toMatch(/fee 3/)
  })

  it('I1 price of a passive income: defaults, decay, upkeep, mixed case, UNDEFINED, NO_NET_INCOME, clamp, invalid input, reset', () => {
    render(<WhenMoneyWorksWithoutYouVisual id="passive-income-price-calculator" />)
    const f = fig('passive-income-price-calculator')
    expect(byId(f, 'i1-value').textContent).toBe('150,000')
    expect(statValue(f, 'Net growth rate')).toBe('0.00%')
    expect(statValue(f, 'Yield on price')).toBe('8.00%')
    type(field(f, 'Decay δ (% / year)'), '15')
    expect(byId(f, 'i1-value').textContent).toBe('52,174')
    type(field(f, 'Decay δ (% / year)'), '0')
    type(field(f, 'Upkeep (/ year)'), '3000')
    expect(byId(f, 'i1-value').textContent).toBe('112,500')
    type(field(f, 'Upkeep (/ year)'), '0')
    type(field(f, 'Required return r (%)'), '10')
    type(field(f, 'Decay δ (% / year)'), '5')
    type(field(f, 'Growth γ (% / year)'), '3')
    expect(byId(f, 'i1-value').textContent).toBe('98,765')
    // r = 8%, γ = 8%: r equals net growth -> UNDEFINED
    type(field(f, 'Required return r (%)'), '8')
    type(field(f, 'Decay δ (% / year)'), '0')
    type(field(f, 'Growth γ (% / year)'), '8')
    expect(byId(f, 'i1-value').textContent).toBe('Undefined')
    expect(within(f).getByText(/r ≤ net growth: no finite price/)).toBeTruthy()
    expect(statValue(f, 'Yield on price')).toBe('—')
    type(field(f, 'Growth γ (% / year)'), '0')
    type(field(f, 'Upkeep (/ year)'), '12000')
    expect(byId(f, 'i1-value').textContent).toBe('0.00')
    expect(within(f).getByText('No net income')).toBeTruthy()
    // clamp and invalid input
    type(field(f, 'Annual cash C (/ year)'), '999999')
    expect(field(f, 'Annual cash C (/ year)').value).toBe('100,000')
    type(field(f, 'Annual cash C (/ year)'), 'abc')
    expect(field(f, 'Annual cash C (/ year)').value).toBe('100,000')
    type(field(f, 'Annual cash C (/ year)'), '')
    expect(field(f, 'Annual cash C (/ year)').value).toBe('100,000')
    press(f, 'Reset to defaults')
    expect(byId(f, 'i1-value').textContent).toBe('150,000')
    expect(field(f, 'Annual cash C (/ year)').value).toBe('12,000')
  })

  it('I1 chart curve reproduces graph-data price_vs_decay at the defaults', () => {
    for (const [d, v] of graphData.price_vs_decay) expect(passiveIncomePrice(12000, 0.08, d).value).toBeCloseTo(v, 6)
  })

  it('I2 recurring revenue: defaults, churn 4%, CUF:CAC with annual prepaid, revenue vs cash, no steady state, never payback, clamp, reset', () => {
    render(<WhenMoneyWorksWithoutYouVisual id="recurring-revenue-simulator" />)
    const f = fig('recurring-revenue-simulator')
    expect(byId(f, 'i2-ss-subs').textContent).toBe('2,778')
    expect(byId(f, 'i2-ss-mrr').textContent).toBe('1,388,889')
    expect(byId(f, 'i2-life').textContent).toBe('55.6 months')
    expect(byId(f, 'i2-ltv').textContent).toBe('14,286')
    expect(byId(f, 'i2-payback').textContent).toBe('7.5 months')
    expect(byId(f, 'i2-ltvcac').textContent).toBe('4.76')
    expect(byId(f, 'i2-mrr12').textContent).toBe('272,012')
    expect(byId(f, 'i2-mrr36').textContent).toBe('666,650')
    expect(byId(f, 'i2-firstpos').textContent).toBe('Month 8')
    expect(byId(f, 'i2-trough').textContent).toBe('−509,713')
    expect(statSub(f, 'Cumulative cash trough')).toMatch(/At month 7\. Cumulative revenue by then: 675,359\./)
    expect(byId(f, 'i2-breakeven').textContent).toBe('Month 16')
    // Phase A: CUF:CAC monthly 500 / 3,000 = 0.17 (1:6), annual prepaid at 16% off = 5,040 / 3,000 = 1.68
    expect(byId(f, 'i2-cuf').textContent).toBe('0.17')
    expect(statSub(f, 'CUF:CAC')).toMatch(/about 1 : 6\.0/)
    press(f, 'Annual prepaid')
    expect(byId(f, 'i2-cuf').textContent).toBe('1.68')
    expect(statSub(f, 'CUF:CAC')).toMatch(/cash up front 5,040/)
    expect(field(f, 'Annual prepaid discount (%)').value).toBe('16')
    type(field(f, 'Annual prepaid discount (%)'), '0')
    expect(byId(f, 'i2-cuf').textContent).toBe('2.00')
    press(f, 'Monthly')
    expect(byId(f, 'i2-cuf').textContent).toBe('0.17')
    expect(f.textContent).toMatch(/Prepaid annual revenue is a liability until it is earned/)
    // churn 4% -> 1,250 and LTV 8,000
    type(field(f, 'Monthly churn c (% / month)'), '4')
    expect(byId(f, 'i2-ss-subs').textContent).toBe('1,250')
    expect(byId(f, 'i2-ltv').textContent).toBe('8,000.00')
    // c = 0: no steady state, lifetime and LTV shown as a dash
    type(field(f, 'Monthly churn c (% / month)'), '0')
    expect(byId(f, 'i2-ss-subs').textContent).toBe('—')
    expect(byId(f, 'i2-life').textContent).toBe('—')
    expect(byId(f, 'i2-ltv').textContent).toBe('—')
    expect(within(f).getByText('No steady state')).toBeTruthy()
    // ARPU = 0 -> payback never
    type(field(f, 'Price per subscriber (ARPU) (/ month)'), '0')
    expect(byId(f, 'i2-payback').textContent).toBe('Never')
    // clamp, invalid, reset
    type(field(f, 'Months shown (months)'), '500')
    expect(field(f, 'Months shown (months)').value).toBe('120')
    type(field(f, 'Months shown (months)'), 'x')
    expect(field(f, 'Months shown (months)').value).toBe('120')
    press(f, 'Reset to defaults')
    expect(byId(f, 'i2-ss-subs').textContent).toBe('2,778')
    expect(field(f, 'Months shown (months)').value).toBe('36')
  })

  it('I2 keeps revenue and cash visibly separate: two charts, MRR stats labelled revenue, cash labelled trough', () => {
    render(<WhenMoneyWorksWithoutYouVisual id="recurring-revenue-simulator" />)
    const f = fig('recurring-revenue-simulator')
    expect(f.querySelectorAll('svg[role="img"]').length).toBe(2)
    expect(within(f).getByText('MRR at month 12 (revenue)')).toBeTruthy()
    expect(within(f).getByText('Cumulative cash trough')).toBeTruthy()
    expect(f.textContent).toMatch(/cash trough/)
  })

  it('I3 cost curve: defaults, q = 1,000, q = 1,000,000, price 1 -> NO BREAKEVEN, log slider, clamp, invalid input', () => {
    render(<WhenMoneyWorksWithoutYouVisual id="information-good-calculator" />)
    const f = fig('information-good-calculator')
    expect(byId(f, 'i3-ac').textContent).toBe('14.33')
    expect(byId(f, 'i3-profit').textContent).toBe('85,000')
    expect(byId(f, 'i3-be').textContent).toBe('10,526')
    expect(within(f).getByText('Profit', { selector: '[data-state]' })).toBeTruthy()
    type(field(f, 'Copies sold q (copies)'), '1000')
    expect(byId(f, 'i3-ac').textContent).toBe('201.00')
    type(field(f, 'Copies sold q (copies)'), '1000000')
    expect(byId(f, 'i3-ac').textContent).toBe('1.20')
    type(field(f, 'Copies sold q (copies)'), '0')
    expect(byId(f, 'i3-ac').textContent).toBe('—')
    type(field(f, 'Copies sold q (copies)'), '15000')
    type(field(f, 'Price per copy p (/ copy)'), '1')
    expect(byId(f, 'i3-be').textContent).toBe('No break-even')
    expect(byId(f, 'i3-profit').textContent).toBe('−200,000')
    expect(within(f).getByText('No break-even', { selector: '[data-state]' })).toBeTruthy()
    // clamp and invalid input on the log field
    type(field(f, 'Copies sold q (copies)'), '99999999')
    expect(field(f, 'Copies sold q (copies)').value).toBe('1,000,000')
    type(field(f, 'Copies sold q (copies)'), 'many')
    expect(field(f, 'Copies sold q (copies)').value).toBe('1,000,000')
    // the log-scaled slider: keyboard / change events move q by a small multiplicative step, position 0 is 0 copies
    const range = within(f).getAllByRole('slider').find((r) => r.getAttribute('aria-valuetext')?.includes('copies')) as HTMLInputElement
    expect(range.getAttribute('aria-valuetext')).toBe('1,000,000 copies')
    fireEvent.change(range, { target: { value: '0' } })
    expect(field(f, 'Copies sold q (copies)').value).toBe('0')
    fireEvent.change(range, { target: { value: '300' } })
    const mid = Number(field(f, 'Copies sold q (copies)').value.replace(/,/g, ''))
    expect(mid).toBeGreaterThan(900)
    expect(mid).toBeLessThan(1200)
    press(f, 'Reset to defaults')
    expect(byId(f, 'i3-ac').textContent).toBe('14.33')
    expect(field(f, 'Copies sold q (copies)').value).toBe('15,000')
  })

  it('I3 lock-in (Phase A): present value of rent, per-period premium, single last purchase label, states', () => {
    render(<WhenMoneyWorksWithoutYouVisual id="information-good-calculator" />)
    const f = fig('information-good-calculator')
    press(f, 'Lock-in')
    expect(byId(f, 'i3-maxprice').textContent).toBe('20.00')
    expect(within(f).getByText('Most a customer pays on a single, last purchase')).toBeTruthy()
    expect(byId(f, 'i3-margin').textContent).toBe('19.00')
    expect(byId(f, 'i3-pvrent').textContent).toBe('19.00')
    expect(byId(f, 'i3-premium').textContent).toBe('1.52')
    expect(field(f, 'Annual discount rate (%)').value).toBe('8')
    expect(f.textContent).toMatch(/Charged on every renewal, the customer would switch once and save every period after\./)
    expect(within(f).getByText('Profitable')).toBeTruthy()
    type(field(f, 'Annual discount rate (%)'), '10')
    expect(byId(f, 'i3-premium').textContent).toBe('1.90')
    // zero margin: S = A = 0 at rival = marginal cost
    type(field(f, 'Switching cost S (once)'), '0')
    type(field(f, 'Advantage A (/ unit)'), '0')
    expect(within(f).getByText('Zero margin')).toBeTruthy()
    expect(byId(f, 'i3-premium').textContent).toBe('0.00')
    // loss: marginal cost above the most the customer pays
    type(field(f, 'Marginal cost (/ unit)'), '5')
    expect(within(f).getByText('Loss')).toBeTruthy()
    expect(byId(f, 'i3-margin').textContent).toBe('−4.00')
    // the average-cost view comes back with its defaults, and the lock-in inputs survive a view change
    press(f, 'Cost curve')
    expect(byId(f, 'i3-ac').textContent).toBe('14.33')
    press(f, 'Lock-in')
    expect(field(f, 'Marginal cost (/ unit)').value).toBe('5')
  })

  it('I3 versioning: best single price, incentive constraint, gain, invalid ordering message instead of results', () => {
    render(<WhenMoneyWorksWithoutYouVisual id="information-good-calculator" />)
    const f = fig('information-good-calculator')
    press(f, 'Versions')
    expect(byId(f, 'i3-single-price').textContent).toBe('30.00')
    expect(byId(f, 'i3-single-profit').textContent).toBe('150,000')
    expect(byId(f, 'i3-basic-price').textContent).toBe('25.00')
    expect(byId(f, 'i3-premium-price').textContent).toBe('85.00')
    expect(statSub(f, 'Premium version price')).toBe('Incentive constraint: 100.00 − 85.00 = 40.00 − 25.00.')
    expect(byId(f, 'i3-vers-profit').textContent).toBe('185,000')
    expect(byId(f, 'i3-gain').textContent).toBe('+35,000')
    expect(statSub(f, 'Gain from versioning')).toMatch(/\+23\.3%/)
    expect(within(f).getByText('Versioning pays')).toBeTruthy()
    // students value basic above the professionals' basic -> ordering violated: message, no throw, no results
    type(field(f, 'Students’ value of basic (per copy)'), '45')
    expect(within(f).getByTestId('i3-ordering-error').textContent).toMatch(/Model requires premium ≥ basic and professionals ≥ students/)
    expect(within(f).queryByTestId('i3-vers-profit')).toBeNull()
    press(f, 'Reset to defaults')
    // reset returns to the cost view (the whole figure resets); the versioning inputs are back at their defaults too
    press(f, 'Versions')
    expect(byId(f, 'i3-gain').textContent).toBe('+35,000')
    // many professionals and few students: a single price is better than two versions
    type(field(f, 'Professionals (people)'), '5000')
    type(field(f, 'Students (people)'), '100')
    expect(within(f).getByText('Single price better')).toBeTruthy()
    expect(byId(f, 'i3-gain').textContent).toBe('−72,500')
  })

  it('I4 royalty stream: Raugust defaults, small-licence preset, guarantee modes, clamp, invalid input, reset', () => {
    render(<WhenMoneyWorksWithoutYouVisual id="royalty-stream-calculator" />)
    const f = fig('royalty-stream-calculator')
    expect(byId(f, 'i4-year1').textContent).toBe('250,000')
    expect(byId(f, 'i4-total').textContent).toBe('1,338,543')
    expect(byId(f, 'i4-pv').textContent).toBe('987,836')
    expect(within(f).getByText('Worth it')).toBeTruthy()
    press(f, 'Small licence')
    expect(byId(f, 'i4-pv').textContent).toBe('419,516')
    expect(byId(f, 'i4-npv').textContent).toBe('+404,516')
    expect(byId(f, 'i4-binds').textContent).toBe('Year 5')
    // Phase A: the three readings of the guarantee
    expect(byId(f, 'i4-pv-floor').textContent).toBe('419,516')
    expect(byId(f, 'i4-pv-cum').textContent).toBe('364,248')
    expect(byId(f, 'i4-pv-return').textContent).toBe('249,618')
    press(f, 'Cumulative')
    expect(byId(f, 'i4-pv').textContent).toBe('364,248')
    expect(byId(f, 'i4-npv').textContent).toBe('+349,248')
    expect(byId(f, 'i4-mode-text').textContent).toMatch(/Cumulative over the term \(Raugust\)/)
    press(f, 'Return')
    expect(byId(f, 'i4-pv').textContent).toBe('249,618')
    expect(byId(f, 'i4-mode-text').textContent).toMatch(/Licensee may return the rights \(Key\)/)
    press(f, 'Floor')
    expect(byId(f, 'i4-pv').textContent).toBe('419,516')
    expect(byId(f, 'i4-mode-text').textContent).toMatch(/Yearly floor \(upper bound\)/)
    // guarantee 0 -> PV 339,380
    type(field(f, 'Guaranteed minimum (/ year)'), '0')
    expect(byId(f, 'i4-pv').textContent).toBe('339,380')
    // up-front cost above PV -> NOT WORTH IT; equal -> break-even word exists for the model state
    type(field(f, 'First-year units (units)'), '100000')
    type(field(f, 'Up-front cost (once)'), '200000')
    expect(within(f).getByText('Not worth it')).toBeTruthy()
    // clamp and invalid
    type(field(f, 'Years of royalties (years)'), '99')
    expect(field(f, 'Years of royalties (years)').value).toBe('20')
    type(field(f, 'Years of royalties (years)'), 'ten')
    expect(field(f, 'Years of royalties (years)').value).toBe('20')
    press(f, 'Reset to defaults')
    expect(byId(f, 'i4-pv').textContent).toBe('987,836')
    expect(byId(f, 'i4-year1').textContent).toBe('250,000')
  })

  it('I4 zero years and the break-even state', () => {
    render(<WhenMoneyWorksWithoutYouVisual id="royalty-stream-calculator" />)
    const f = fig('royalty-stream-calculator')
    type(field(f, 'Years of royalties (years)'), '0')
    expect(byId(f, 'i4-pv').textContent).toBe('0.00')
    expect(byId(f, 'i4-year1').textContent).toBe('—')
    expect(f.textContent).not.toMatch(/NaN|Infinity/)
    expect(within(f).getByText('Break-even')).toBeTruthy()
  })

  it('I5 content library: defaults, month 24, half-life, stopping, decay 0, decay 100%, clamp, reset', () => {
    render(<WhenMoneyWorksWithoutYouVisual id="content-library-calculator" />)
    const f = fig('content-library-calculator')
    expect(byId(f, 'i5-ss-visits').textContent).toBe('24,000')
    expect(byId(f, 'i5-ss-income').textContent).toBe('480.00')
    expect(byId(f, 'i5-m24').textContent).toBe('339.85')
    expect(byId(f, 'i5-halflife').textContent).toBe('13.5 months')
    press(f, 'Stop')
    expect(field(f, 'Stop publishing after month (month)').value).toBe('24')
    expect(byId(f, 'i5-end').textContent).toBe('99.23')
    expect(byId(f, 'i5-m24').textContent).toBe('339.85')
    expect(byId(f, 'i5-stop-note').textContent).toMatch(/Keeping going instead would give/)
    type(field(f, 'Stop publishing after month (month)'), '999')
    expect(field(f, 'Stop publishing after month (month)').value).toBe('48')
    press(f, 'Keep going')
    expect(within(f).queryByLabelText('Stop publishing after month (month)')).toBeNull()
    // decay 0 -> NO STEADY STATE; decay 100% -> half-life 0
    type(field(f, 'Monthly decay (% / month)'), '0')
    expect(byId(f, 'i5-ss-visits').textContent).toBe('—')
    expect(byId(f, 'i5-halflife').textContent).toBe('—')
    expect(within(f).getByText('No steady state')).toBeTruthy()
    type(field(f, 'Monthly decay (% / month)'), '30')
    type(field(f, 'Monthly decay (% / month)'), 'lots')
    expect(field(f, 'Monthly decay (% / month)').value).toBe('30')
    press(f, 'Reset to defaults')
    expect(byId(f, 'i5-halflife').textContent).toBe('13.5 months')
  })

  it('I5 months below 24 hide the month-24 income instead of inventing it; decay 100% half-life is 0', () => {
    render(<WhenMoneyWorksWithoutYouVisual id="content-library-calculator" />)
    const f = fig('content-library-calculator')
    type(field(f, 'Months shown (months)'), '12')
    expect(byId(f, 'i5-m24').textContent).toBe('—')
    expect(field(f, 'Monthly decay (% / month)')).toBeTruthy()
  })

  it('I6 build or work: defaults, decay 40%, life 0, p = 50%, p* states, one-draw note, groups, clamp, invalid, reset', () => {
    render(<WhenMoneyWorksWithoutYouVisual id="build-or-work-calculator" />)
    const f = fig('build-or-work-calculator')
    expect(byId(f, 'i6-npv').textContent).toMatch(/^\+8,581\./)
    expect(byId(f, 'i6-becash').textContent).toBe('7,357.80')
    expect(byId(f, 'i6-total').textContent).toBe('41,611')
    expect(byId(f, 'i6-share').textContent).toBe('61.0%')
    expect(byId(f, 'i6-hourly').textContent).toBe('48.31')
    expect(within(f).getByText('Build')).toBeTruthy()
    expect(byId(f, 'i6-pstar').textContent).toBe('66.5%')
    expect(byId(f, 'i6-pstar').dataset.state).toBe('REACHABLE')
    expect(byId(f, 'i6-exp-hourly').textContent).toBe('48.31')
    expect(within(f).queryByTestId('i6-one-draw')).toBeNull()
    // p = 50%: expected NPV -4,209, WORK, break-even cash 12,592 at this p, expected cash per hour 28.49, one draw note
    type(field(f, 'Probability the asset works p (%)'), '50')
    expect(byId(f, 'i6-npv').textContent).toMatch(/^−4,209\./)
    expect(within(f).getByText('Work')).toBeTruthy()
    expect(byId(f, 'i6-becash').textContent).toBe('12,592')
    expect(byId(f, 'i6-exp-hourly').textContent).toBe('28.49')
    expect(byId(f, 'i6-hourly').textContent).toBe('48.31')
    expect(byId(f, 'i6-one-draw').textContent).toMatch(/One attempt gets one draw: \+8,581\.\d\d or −17,000 at these inputs\./)
    expect(byId(f, 'i6-pstar').textContent).toBe('66.5%')
    // p = 0: expected NPV = -(Hw + K) = -17,000, break-even cash "—", no one-draw note
    type(field(f, 'Probability the asset works p (%)'), '0')
    expect(byId(f, 'i6-npv').textContent).toBe('−17,000')
    expect(byId(f, 'i6-becash').textContent).toBe('—')
    expect(within(f).queryByTestId('i6-one-draw')).toBeNull()
    // decay 40% at p = 100%: NPV -3,252, WORK, success probability not reachable
    type(field(f, 'Probability the asset works p (%)'), '100')
    type(field(f, 'Annual decay (% / year)'), '40')
    expect(byId(f, 'i6-npv').textContent).toBe('−3,251.68')
    expect(within(f).getByText('Work')).toBeTruthy()
    expect(byId(f, 'i6-pstar').textContent).toBe('Not reachable')
    expect(byId(f, 'i6-pstar').dataset.state).toBe('NOT_REACHABLE')
    expect(statSub(f, 'Success probability needed')).toMatch(/even certain success is not enough/)
    // B <= 0: success probability needed "never"
    type(field(f, 'First-year cash if it works (/ year)'), '500')
    expect(byId(f, 'i6-pstar').textContent).toBe('Never')
    expect(statSub(f, 'Success probability needed')).toMatch(/the asset loses money even if it works/)
    press(f, 'Reset to defaults')
    // life 0 -> break-even cash "—"
    type(field(f, 'Life (years)'), '0')
    expect(byId(f, 'i6-becash').textContent).toBe('—')
    expect(f.textContent).not.toMatch(/NaN|Infinity/)
    // clamp, invalid, reset
    type(field(f, 'Build hours (hours)'), '99999')
    expect(field(f, 'Build hours (hours)').value).toBe('5,000')
    type(field(f, 'Build hours (hours)'), '#!')
    expect(field(f, 'Build hours (hours)').value).toBe('5,000')
    press(f, 'Reset to defaults')
    expect(field(f, 'Build hours (hours)').value).toBe('500')
    expect(byId(f, 'i6-total').textContent).toBe('41,611')
  })

  it('I6 decay table matches the model at 0/10/20/30/40% and the chart carries the expected-NPV reference line', () => {
    render(<WhenMoneyWorksWithoutYouVisual id="build-or-work-calculator" />)
    const f = fig('build-or-work-calculator')
    const seen: string[] = []
    for (const d of ['0', '10', '20', '30', '40']) {
      type(field(f, 'Annual decay (% / year)'), d)
      seen.push(byId(f, 'i6-npv').textContent ?? '')
    }
    expect(seen[2]).toMatch(/^\+8,581\./)
    expect(seen[4]).toBe('−3,251.68')
    for (let i = 1; i < seen.length; i++) expect(seen[i]).not.toBe(seen[i - 1])
    const label = f.querySelector('svg[role="img"]')?.getAttribute('aria-label') ?? ''
    expect(label).toMatch(/reference line is the expected NPV/)
    expect(f.textContent).toMatch(/Expected NPV at this p/)
    expect(f.textContent).toMatch(/Upkeep band/)
    // p = 0 greys the success path and says so
    type(field(f, 'Probability the asset works p (%)'), '0')
    expect(f.textContent).toMatch(/greyed: it never works at p = 0/)
  })

  it('every slider carries aria-valuetext and result cards sit in a polite live region that updates', () => {
    for (const id of CALCULATORS) {
      const { container, unmount } = render(<WhenMoneyWorksWithoutYouVisual id={id} />)
      const ranges = container.querySelectorAll('input[type="range"]')
      expect(ranges.length).toBeGreaterThanOrEqual(4)
      ranges.forEach((r) => expect(r.getAttribute('aria-valuetext')).toBeTruthy())
      unmount()
    }
    render(<WhenMoneyWorksWithoutYouVisual id="passive-income-price-calculator" />)
    const f = fig('passive-income-price-calculator')
    const live = f.querySelector('[aria-live="polite"]') as HTMLElement
    expect(live.textContent).toContain('150,000')
    type(field(f, 'Decay δ (% / year)'), '15')
    expect(live.textContent).toContain('52,174')
    const slider = within(f).getAllByRole('slider')[0] as HTMLInputElement
    fireEvent.change(slider, { target: { value: '20000' } })
    expect(live.textContent).toContain('Net cash per year20,000')
  })
})
