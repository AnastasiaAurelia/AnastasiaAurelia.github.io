import { describe, expect, it } from 'vitest'
import { fireEvent, render, within } from '@testing-library/react'
import { YourOwnBankCover, YourOwnBankVisual } from '../your-own-bank-visuals'
import { YOUR_OWN_BANK_FIGURE_NUMBERS as NUM, YOUR_OWN_BANK_VISUALS } from '../your-own-bank-visual-ids'
import * as M from '@/lib/your-own-bank-math'
import graphData from '@/content/articles/data/your-own-bank-graph-data.json'

/** Acceptance values come from interactive-spec.md / numbers.json (Python reference model, Article 07). */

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
const type = (input: HTMLInputElement, value: string) => {
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const press = (el: HTMLElement, name: RegExp | string) => fireEvent.click(within(el).getByRole('button', { name }))
const testid = (el: HTMLElement, id: string) => within(el).getByTestId(id)
const text = (el: HTMLElement) => el.textContent ?? ''

const CALCULATORS = [
  'finance-everything-calculator',
  'policy-loan-clock',
  'cash-value-builder',
  'credit-creation-calculator',
  'liquidity-stress-test',
  'repay-yourself-calculator',
]

describe('your-own-bank visuals (Article 07)', () => {
  it('renders all 9 ids with numbered captions in reading order and no NaN/undefined/Infinity', () => {
    expect(YOUR_OWN_BANK_VISUALS).toHaveLength(9)
    expect(YOUR_OWN_BANK_VISUALS.map((id) => NUM[id])).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9])
    for (const id of YOUR_OWN_BANK_VISUALS) {
      const { container, unmount } = render(<YourOwnBankVisual id={id} />)
      expect(container.querySelector('figcaption')?.textContent).toMatch(new RegExp(`(Figure|Interactive) ${NUM[id]}`))
      expect(container.querySelector('[data-visual-stub]')).toBeNull()
      expect(container.textContent).not.toMatch(/NaN|undefined|Infinity/)
      expect(container.textContent).not.toMatch(/\$\$|\*/)
      unmount()
    }
    expect(render(<YourOwnBankVisual id="not-a-visual" />).container.innerHTML).toBe('')
  })

  it('every calculator carries the mandatory disclaimer and a badge', () => {
    for (const id of CALCULATORS) {
      const { container, unmount } = render(<YourOwnBankVisual id={id} />)
      expect(container.textContent).toMatch(/Illustrative inputs\. Not a description of any insurance product, and not financial, insurance or tax advice\./)
      expect(container.textContent).toMatch(/Illustrative model|Identity/)
      expect(container.querySelector('[aria-live="polite"]')).toBeTruthy()
      expect(container.querySelector('button')).toBeTruthy()
      unmount()
    }
  })

  it('cover renders an SVG with the specified description and no NaN', () => {
    const { container } = render(<YourOwnBankCover />)
    expect(container.querySelector('svg desc')?.textContent).toBe('An open round vault door with an empty interior.')
    expect(container.textContent).not.toMatch(/NaN|undefined/)
  })

  it('F1 balance sheets: three panels and the thesis caption', () => {
    const { container } = render(<YourOwnBankVisual id="own-bank-balance-sheet-diagram" />)
    expect(container.querySelectorAll('[data-panel]').length).toBe(3)
    expect(container.textContent).toMatch(/lending creates deposits/)
    expect(container.textContent).toMatch(/An insurer lends money it already has/)
  })

  it('F5 waterfall shows the four numbers in order; matches graph-data', () => {
    const { container } = render(<YourOwnBankVisual id="savings-gap-decomposition" />)
    const label = container.querySelector('svg')?.getAttribute('aria-label') ?? ''
    const g = graphData.savings_gap_decomposition
    expect(Math.round(g.fv_6)).toBe(389927)
    for (const v of ['389,927', '80,235', '309,692', '34,109', '275,583']) expect(label).toContain(v)
    expect(label.indexOf('389,927')).toBeLessThan(label.indexOf('80,235'))
    expect(label.indexOf('309,692')).toBeLessThan(label.indexOf('34,109'))
    expect(container.textContent).toMatch(/Before counting the death benefit, guarantees and taxes/)
  })

  it('F6 timeline lists the six events with source authors', () => {
    const { container } = render(<YourOwnBankVisual id="lapse-history-timeline" />)
    const items = container.querySelectorAll('ol > li')
    expect(items.length).toBe(6)
    expect(Array.from(items).map((li) => li.getAttribute('data-year'))).toEqual(['1852', '1873', '1880', '1892', '1905', '1920'])
    for (const a of ['Murphy', 'Zelizer', 'Keller']) expect(container.textContent).toContain(a)
    expect(container.textContent).toMatch(/Source data/)
  })

  it('I1: defaults, direct recognition, T = 0, bank-rate table, clamp, invalid input, reset', () => {
    render(<YourOwnBankVisual id="finance-everything-calculator" />)
    const f = fig('finance-everything-calculator')
    expect(statValue(f, 'Pay cash')).toBe('10,146.77')
    expect(statSub(f, 'Pay cash')).toMatch(/6\.00%/)
    expect(statValue(f, 'Bank loan')).toBe('12,076.55')
    expect(statValue(f, 'Withdraw from policy')).toBe('6,499.59')
    expect(statSub(f, 'Withdraw from policy')).toMatch(/4\.00%/)
    expect(statValue(f, 'Policy loan')).toBe('8,288.45')
    expect(statSub(f, 'Policy loan')).toMatch(/5\.00%/)
    expect(testid(f, 'i1-verdict-invested').dataset.verdict).toBe('PAY_CASH_CHEAPER')
    expect(testid(f, 'i1-verdict-policy').dataset.verdict).toBe('WITHDRAW_CHEAPER')
    expect(text(f)).toMatch(/Compare within a panel\. Across panels, the difference is where the money sits \(r vs c\)\./)
    // bank-rate table from the article
    const bankRate = field(f, 'Bank loan rate, i_b (%/yr)')
    type(bankRate, '5')
    expect(statValue(f, 'Bank loan')).toBe('8,288.45')
    expect(testid(f, 'i1-verdict-invested').dataset.verdict).toBe('BORROW_CHEAPER')
    type(bankRate, '6')
    expect(statValue(f, 'Bank loan')).toBe('10,146.77')
    expect(testid(f, 'i1-verdict-invested').dataset.verdict).toBe('EQUAL')
    type(bankRate, '9')
    expect(statValue(f, 'Bank loan')).toBe('16,158.72')
    expect(testid(f, 'i1-verdict-invested').dataset.verdict).toBe('PAY_CASH_CHEAPER')
    // policy loan = crediting -> EQUAL
    type(field(f, 'Policy loan rate, i_p (%/yr)'), '4')
    expect(testid(f, 'i1-verdict-policy').dataset.verdict).toBe('EQUAL')
    // clamp, invalid input revert
    type(bankRate, '99')
    expect((bankRate as HTMLInputElement).value).toBe('25')
    type(bankRate, 'abc')
    expect(bankRate.value).toBe('25')
    // direct recognition
    press(f, /Reset to defaults/)
    press(f, /Crediting on the loaned part differs \(direct recognition\)/)
    expect(statValue(f, 'Policy loan')).toBe('11,665.61')
    expect(statSub(f, 'Policy loan')).toMatch(/6\.79%/)
    // no horizon
    type(field(f, 'Horizon, T (years)'), '0')
    expect(testid(f, 'i1-state').dataset.state).toBe('NO_HORIZON')
    expect(statValue(f, 'Pay cash')).toBe('0.00')
    expect(statSub(f, 'Pay cash')).toMatch(/— \(no horizon\)/)
    press(f, /Reset to defaults/)
    expect(statValue(f, 'Pay cash')).toBe('10,146.77')
    expect(field(f, 'Price, P (units)').value).toBe('30,000')
  })

  it('I2: defaults, the always-visible lapse-point line, (i - c)L note, states, clamp, revert, reset', () => {
    render(<YourOwnBankVisual id="policy-loan-clock" />)
    const f = fig('policy-loan-clock')
    expect(testid(f, 'i2-years').textContent).toBe('30.9 years')
    expect(statSub(f, 'Years to the action threshold')).toMatch(/year 31/)
    expect(testid(f, 'i2-state').dataset.state).toBe('LIMIT_REACHED')
    // Phase A: relabelled threshold input and the second, always-visible line
    expect(field(f, 'Action threshold (lapse at 100%) (% of cash value)').value).toBe('90')
    expect(testid(f, 'i2-lapse-line').textContent).toBe('Lapse point (100%): 36.4 years')
    expect(text(f)).toMatch(/The policy lapses when loan plus interest reaches the cash surrender value/)
    expect(text(f)).toMatch(/\(i − c\)·L/)
    expect(testid(f, 'i2-stop').textContent).toBe('1,000.00')
    // the lapse line stays visible and correct when the loan rate changes
    const i = field(f, 'Loan rate, i (%/yr)')
    type(i, '8')
    expect(testid(f, 'i2-years').textContent).toBe('15.6 years')
    expect(testid(f, 'i2-lapse-line').textContent).toMatch(/^Lapse point \(100%\): \d+\.\d years$/)
    type(i, '7')
    expect(testid(f, 'i2-years').textContent).toBe('20.7 years')
    type(i, '5')
    expect(testid(f, 'i2-years').textContent).toBe('61.4 years')
    expect(testid(f, 'i2-state').dataset.state).toBe('NOT_WITHIN_HORIZON')
    expect(testid(f, 'i2-lapse-line').textContent).toContain('Lapse point (100%): 72.4 years (beyond the 60-year horizon)')
    // i = c -> NEVER; lapse line says never
    type(i, '4')
    expect(testid(f, 'i2-state').dataset.state).toBe('NEVER')
    expect(testid(f, 'i2-lapse-line').textContent).toBe('Lapse point (100%): never')
    expect(text(f)).toMatch(/does not rise even without repayment/)
    type(i, '6')
    // repayment
    type(field(f, 'Annual repayment, R (units/yr)'), '8000')
    expect(testid(f, 'i2-state').dataset.state).toBe('REPAID')
    expect(testid(f, 'i2-years').textContent).toBe('Year 9')
    // at limit now
    press(f, /Reset to defaults/)
    type(field(f, 'Loan now, L₀ (units)'), '90000')
    expect(testid(f, 'i2-state').dataset.state).toBe('AT_LIMIT_NOW')
    expect(testid(f, 'i2-lapse-line').textContent).toBe(`Lapse point (100%): ${lapseNow()}`)
    // clamp, revert
    const m = field(f, 'Action threshold (lapse at 100%) (% of cash value)')
    type(m, '10')
    expect(m.value).toBe('50')
    type(m, 'x')
    expect(m.value).toBe('50')
    press(f, /Reset to defaults/)
    expect(testid(f, 'i2-years').textContent).toBe('30.9 years')
    expect(testid(f, 'i2-lapse-line').textContent).toBe('Lapse point (100%): 36.4 years')
  })

  it('I3: defaults, Donohoe preset (42.25%), renamed traditional preset, 50% load, total loss, clamp, revert, reset', () => {
    render(<YourOwnBankVisual id="cash-value-builder" />)
    const f = fig('cash-value-builder')
    expect(statValue(f, 'Cash value at year 20')).toBe('275,583')
    expect(testid(f, 'i3-breakeven').textContent).toBe('Year 9')
    expect(statValue(f, 'Ordinary saving at r, year 20')).toBe('389,927')
    expect(statValue(f, 'Gap to ordinary saving')).toBe('114,344')
    expect(statValue(f, 'of which loads and fees')).toBe('34,109.15')
    expect(statValue(f, 'of which lower crediting rate')).toBe('80,235.25')
    const rowReturn = (y: number) => f.querySelector(`tr[data-year="${y}"] [data-return]`)?.textContent
    expect(rowReturn(1)).toBe('−89.60%')
    expect(rowReturn(5)).toBe('−4.86%')
    expect(rowReturn(10)).toBe('1.06%')
    expect(rowReturn(20)).toBe('2.96%')
    expect(f.querySelector('tr[data-year="1"]')?.textContent).toContain('1,040.00')
    expect(f.querySelector('tr[data-year="5"]')?.textContent).toContain('43,171.72')
    expect(f.querySelector('tr[data-year="10"]')?.textContent).toContain('106,038')
    // Phase A presets
    const trad = within(f).getByRole('button', { name: 'Traditional, coverage-first design (illustrative)' })
    const don = within(f).getByRole('button', { name: 'Donohoe commission schedule (≈42%)' })
    expect(trad.getAttribute('aria-pressed')).toBe('true')
    fireEvent.click(don)
    expect(don.getAttribute('aria-pressed')).toBe('true')
    expect(field(f, 'First-year load, ℓ₁ (% of premium)').value).toBe('42.25')
    expect(field(f, 'Later-year load, ℓ (% of premium)').value).toBe('5')
    expect(field(f, 'Crediting rate, c (%/yr)').value).toBe('4')
    expect(field(f, 'Annual premium, π (units/yr)').value).toBe('10,000')
    expect(testid(f, 'i3-breakeven').textContent).toBe('Year 6')
    expect(rowReturn(20)).toBe('3.30%')
    expect(text(f)).toMatch(/Neither preset is a product illustration/)
    // the preset values equal the model (fixture case ℓ₁ = 0.4225)
    const model = M.cashValuePath(10000, 20, 0.04, 0.4225, 0.05, 0)
    expect(model.breakeven_year).toBe(6)
    expect((model.irr[19] as number) * 100).toBeCloseTo(3.295, 2)
    // editing away from the preset marks Custom
    type(field(f, 'Later-year load, ℓ (% of premium)'), '6')
    expect(within(f).getByRole('button', { name: 'Custom' }).getAttribute('aria-pressed')).toBe('true')
    fireEvent.click(trad)
    expect(field(f, 'First-year load, ℓ₁ (% of premium)').value).toBe('90')
    // 50% load -> year 7, 3.24%
    type(field(f, 'First-year load, ℓ₁ (% of premium)'), '50')
    expect(testid(f, 'i3-breakeven').textContent).toBe('Year 7')
    expect(rowReturn(20)).toBe('3.24%')
    // 100% loads -> total loss, not within horizon
    type(field(f, 'First-year load, ℓ₁ (% of premium)'), '100')
    type(field(f, 'Later-year load, ℓ (% of premium)'), '30')
    type(field(f, 'Annual fee (units/yr)'), '1000')
    expect(testid(f, 'i3-breakeven').dataset.state).toBe('NOT_WITHIN_HORIZON')
    expect(testid(f, 'i3-breakeven').textContent).toBe('Not within 20 years')
    expect(rowReturn(1)).toBe('total loss')
    // clamp + revert
    const n = field(f, 'Years shown, n (years)')
    type(n, '99')
    expect(n.value).toBe('40')
    type(n, 'abc')
    expect(n.value).toBe('40')
    press(f, /Reset to defaults/)
    expect(n.value).toBe('20')
    expect(testid(f, 'i3-breakeven').textContent).toBe('Year 9')
  })

  it('I4: defaults, created amount, c = 100% shows "created = 0", toggle, d = 0, clamp, reset', () => {
    render(<YourOwnBankVisual id="credit-creation-calculator" />)
    const f = fig('credit-creation-calculator')
    expect(statValue(f, 'Isolated-bank loans x')).toBe('1,097,561')
    expect(statSub(f, 'Isolated-bank loans x')).toMatch(/1,097,560/)
    expect(testid(f, 'i4-created').textContent).toBe('197,561')
    expect(statValue(f, 'Above d(1 − c)')).toBe('+22.0%')
    expect(statValue(f, 'System limit: loans')).toBe('9,000,000')
    expect(statValue(f, 'System limit: deposits')).toBe('10,000,000')
    expect(testid(f, 'i4-state').dataset.state).toBe('DEPOSITS_CREATED')
    // k = 100% -> x = system limit
    const k = field(f, 'Loans that stay in the bank, k (%)')
    type(k, '100')
    expect(statValue(f, 'Isolated-bank loans x')).toBe('9,000,000')
    type(k, '20')
    // Phase A: c = 100% (toggle) -> created = 0 wording, not "you can lend nothing"
    press(f, 'You, as your own bank')
    expect(testid(f, 'i4-state').dataset.state).toBe('NO_DEPOSITS_CREATED')
    expect(testid(f, 'i4-created').textContent).toBe('0.00')
    expect(text(f)).toMatch(/created = 0: nobody keeps the use of the money you lend/)
    expect(text(f)).not.toMatch(/lend nothing/i)
    expect(statValue(f, 'Most you can lend of your own money')).toBe('1,000,000')
    expect(statValue(f, 'System limit: loans')).toBe('0.00')
    expect(statValue(f, 'System limit: deposits')).toBe('1,000,000')
    expect(statValue(f, 'Above d(1 − c)')).toBe('—')
    // back to a bank restores the previous reserve ratio
    press(f, 'A bank')
    expect(field(f, 'Reserve ratio, c (%)').value).toBe('10')
    // c = 100% typed by hand shows the same wording
    type(field(f, 'Reserve ratio, c (%)'), '100')
    expect(testid(f, 'i4-state').dataset.state).toBe('NO_DEPOSITS_CREATED')
    expect(text(f)).toMatch(/created = 0/)
    // clamp c min 1%, d = 0
    const c = field(f, 'Reserve ratio, c (%)')
    type(c, '0')
    expect(c.value).toBe('1')
    type(field(f, 'Original deposit, d (units)'), '0')
    expect(testid(f, 'i4-state').dataset.state).toBe('NO_DEPOSIT')
    expect(testid(f, 'i4-created').textContent).toBe('0.00')
    expect(text(f)).toMatch(/Created per unit deposited: —/)
    type(field(f, 'Original deposit, d (units)'), 'abc')
    expect(field(f, 'Original deposit, d (units)').value).toBe('0')
    press(f, /Reset to defaults/)
    expect(statValue(f, 'Isolated-bank loans x')).toBe('1,097,561')
  })

  it('I5: defaults, premium footnote, tiers, SHORT/COVERED equality, clamp, revert, reset', () => {
    render(<YourOwnBankVisual id="liquidity-stress-test" />)
    const f = fig('liquidity-stress-test')
    expect(testid(f, 'i5-months').textContent).toBe('17.3')
    expect(statValue(f, 'From cash')).toBe('2.0 months')
    expect(statValue(f, 'From the policy loan')).toBe('12.0 months')
    expect(statValue(f, 'From the credit line')).toBe('3.3 months')
    expect(testid(f, 'i5-drawn').textContent).toBe('6,000.00 + 30,000.00 + 0.00')
    expect(testid(f, 'i5-interest').textContent).toBe('825.00')
    expect(testid(f, 'i5-state').dataset.state).toBe('COVERED')
    expect(testid(f, 'i5-premium-note').textContent).toBe(
      'Premiums still fall due during the stress. With 10,000 a year of premiums (the Part III example), paying them from the reserve shortens the runway by about 3.3 months.',
    )
    // cash 36,000 alone with need 36,000 -> COVERED (equality)
    type(field(f, 'Cash (units)'), '36000')
    type(field(f, 'Policy cash value (units)'), '0')
    type(field(f, 'Credit line (units)'), '0')
    expect(testid(f, 'i5-state').dataset.state).toBe('COVERED')
    // cash 1,000 alone -> SHORT, uncovered 35,000
    type(field(f, 'Cash (units)'), '1000')
    expect(testid(f, 'i5-state').dataset.state).toBe('SHORT')
    expect(testid(f, 'i5-uncovered').textContent).toBe('35,000.00')
    // zero balances -> SHORT with 0 months
    type(field(f, 'Cash (units)'), '0')
    expect(testid(f, 'i5-months').textContent).toBe('0.0')
    expect(testid(f, 'i5-state').dataset.state).toBe('SHORT')
    // clamp + revert
    const len = field(f, 'Stress length (months)')
    type(len, '99')
    expect(len.value).toBe('36')
    type(len, '')
    expect(len.value).toBe('36')
    press(f, /Reset to defaults/)
    expect(testid(f, 'i5-months').textContent).toBe('17.3')
    expect(len.value).toBe('12')
  })

  it('I6: route comparison defaults, Route B wording, equality, loan route richer, reset', () => {
    render(<YourOwnBankVisual id="repay-yourself-calculator" />)
    const f = fig('repay-yourself-calculator')
    expect(statValue(f, 'Annual payment')).toBe('6,929.24')
    expect(statValue(f, 'Route A: policy loan, repaid')).toBe('36,499.59')
    expect(statValue(f, 'Route B: pay from ordinary savings and refill the account')).toBe('37,531.02')
    expect(statValue(f, 'Difference A − B')).toBe('−1,031.43')
    expect(statValue(f, 'Interest paid to the insurer (route A)')).toBe('4,646.22')
    expect(testid(f, 'i6-state').dataset.state).toBe('WITHDRAW_ROUTE_RICHER')
    expect(testid(f, 'i6-route-b-note').textContent).toBe(
      'Inside a participating whole-life policy, withdrawals are usually irreversible and cut the death benefit; this route is ordinary self-financing.',
    )
    expect(text(f)).not.toMatch(/withdraw-and-refill/i)
    // i = c = 4% -> payment 6,738.81, EQUAL
    const i = field(f, 'Policy loan rate, i (%/yr)')
    type(i, '4')
    expect(statValue(f, 'Annual payment')).toBe('6,738.81')
    expect(testid(f, 'i6-state').dataset.state).toBe('EQUAL')
    type(i, '3')
    expect(testid(f, 'i6-state').dataset.state).toBe('LOAN_ROUTE_RICHER')
    // clamp and invalid input
    const years = field(f, 'Years, n (years)')
    type(years, '99')
    expect(years.value).toBe('30')
    type(years, 'zzz')
    expect(years.value).toBe('30')
    press(f, /Reset to defaults/)
    expect(statValue(f, 'Annual payment')).toBe('6,929.24')
    expect(years.value).toBe('5')
  })

  it('I6 spread panel: defaults, residual spread 300 / 900, replacing saving, NO_SPREAD display rule, NO_OVERLAP', () => {
    render(<YourOwnBankVisual id="repay-yourself-calculator" />)
    const f = fig('repay-yourself-calculator')
    press(f, 'The spread')
    expect(statValue(f, 'Overlap')).toBe('30,000.00')
    expect(statValue(f, 'Interest bill per year')).toBe('2,700.00')
    expect(testid(f, 'i6-spread-cost').textContent).toBe('1,500.00')
    expect(statValue(f, 'Share of the bill')).toBe('55.6%')
    expect(testid(f, 'i6-spread-state').dataset.state).toBe('SPREAD_COST')
    expect(testid(f, 'i6-saving').textContent).toBe('Saving from repaying: 1,500.00 a year.')
    expect(testid(f, 'i6-replacing').textContent).toBe('Replacing the 9.00% debt with a 5.00% policy loan saves 1,200.00 a year.')
    // Phase A: residual spread on a policy loan
    expect(testid(f, 'i6-residual').textContent).toBe('300.00')
    press(f, /Crediting on the loaned part differs \(direct recognition\)/)
    expect(testid(f, 'i6-residual').textContent).toBe('900.00')
    // NO_SPREAD: never a negative cost
    type(field(f, 'Debt rate, i (%/yr)'), '3')
    expect(testid(f, 'i6-spread-state').dataset.state).toBe('NO_SPREAD')
    expect(testid(f, 'i6-saving').textContent).toBe('Saving from repaying: none (keeping the savings earns 1.00 percentage points a year more).')
    expect(testid(f, 'i6-spread-cost').textContent).toBe('None')
    expect(statValue(f, 'Share of the bill')).toBe('—')
    expect(testid(f, 'i6-replacing').textContent).toMatch(/would not be cheaper/)
    type(field(f, 'Debt rate, i (%/yr)'), '4')
    expect(testid(f, 'i6-saving').textContent).toBe('Saving from repaying: none (keeping the savings earns the same).')
    // NO_OVERLAP
    type(field(f, 'Savings, S (units)'), '0')
    expect(testid(f, 'i6-spread-state').dataset.state).toBe('NO_OVERLAP')
    // clamp + revert + reset
    const debt = field(f, 'Debt, D (units)')
    type(debt, '999999')
    expect(debt.value).toBe('200,000')
    type(debt, 'abc')
    expect(debt.value).toBe('200,000')
    press(f, /Reset to defaults/)
    expect(within(f).getByRole('button', { name: 'Route comparison' }).getAttribute('aria-pressed')).toBe('true')
    expect(statValue(f, 'Annual payment')).toBe('6,929.24')
  })
})

/** The lapse line when the loan is already at the 90% threshold but not yet at 100%: closed-form lapse year. */
function lapseNow(): string {
  const r = M.loanClock(100000, 90000, 0.06, 0.04, 1.0, 0, 60)
  return r.state === 'AT_LIMIT_NOW' ? 'now (year 0)' : `${(r.t_star as number).toFixed(1)} years`
}
