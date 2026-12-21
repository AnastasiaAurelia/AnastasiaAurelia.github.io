import { describe, expect, it } from 'vitest'
import { fireEvent, render, within } from '@testing-library/react'
import { CompaniesThatOwnCompaniesCover, CompaniesThatOwnCompaniesVisual } from '../companies-that-own-companies-visuals'
import {
  COMPANIES_THAT_OWN_COMPANIES_FIGURE_NUMBERS as NUM,
  COMPANIES_THAT_OWN_COMPANIES_VISUALS as IDS,
} from '../companies-that-own-companies-visual-ids'

/**
 * Acceptance values come from the private interactive-spec.md and numbers.json of the Python reference model (Article 06),
 * including the Phase A additions (regimes A-E in I5, keiretsu presets in I3, outsiders' net loss in I4).
 */

const fig = (id: string) => document.querySelector(`figure[data-figure-number="${NUM[id]}"]`) as HTMLElement
const statValue = (el: HTMLElement, label: string | RegExp) => {
  const l = within(el).getAllByText(label).find((n) => n.classList.contains('label-mono')) as HTMLElement
  expect(l, String(label)).toBeTruthy()
  return (l.nextElementSibling as HTMLElement).textContent ?? ''
}
/** The typed field of a SliderField, found by its aria-label. */
const field = (el: HTMLElement, label: RegExp | string) => {
  const found = Array.from(el.querySelectorAll<HTMLInputElement>('input[type="text"]')).find((i) => {
    const a = i.getAttribute('aria-label') ?? ''
    return typeof label === 'string' ? a === label : label.test(a)
  })
  expect(found, String(label)).toBeTruthy()
  return found as HTMLInputElement
}
/** Real typing: change (sets the draft) then blur (commits: clamp, snap, or revert). */
const type = (input: HTMLInputElement, value: string) => {
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const press = (el: HTMLElement, name: RegExp | string) => fireEvent.click(within(el).getByRole('button', { name }))
const text = (el: HTMLElement) => el.textContent ?? ''

describe('companies-that-own-companies visuals (Article 06)', () => {
  it('renders all 11 ids in reading order with numbered captions and no NaN/undefined/Infinity', () => {
    expect(IDS).toHaveLength(11)
    expect(IDS.map((id) => NUM[id])).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    for (const id of IDS) {
      const { container, unmount } = render(<CompaniesThatOwnCompaniesVisual id={id} />)
      expect(container.querySelector('figcaption')?.textContent).toMatch(new RegExp(`(Figure|Interactive) ${NUM[id]}`))
      expect(container.querySelector('[data-visual-stub]')).toBeNull()
      expect(container.textContent).not.toMatch(/NaN|undefined|Infinity/)
      unmount()
    }
    expect(render(<CompaniesThatOwnCompaniesVisual id="no-such-id" />).container.innerHTML).toBe('')
  })

  it('kind badges, evidence tags and mandatory notes', () => {
    const badge = (id: string) => {
      const { container, unmount } = render(<CompaniesThatOwnCompaniesVisual id={id} />)
      const t = text(container)
      unmount()
      return t
    }
    expect(badge('ownership-chain-explorer')).toMatch(/Identity/)
    for (const id of ['dividend-flow-simulator', 'tunneling-incentive-calculator', 'cross-shareholding-calculator', 'reinvest-or-payout-calculator', 'liability-separation-calculator'])
      expect(badge(id)).toMatch(/Illustrative model/)
    for (const id of ['kokudo-seibu-chain', 'control-premium-chart']) expect(badge(id)).toMatch(/Source data/)
    expect(badge('berkshire-capital-flow-diagram')).toMatch(/Source data \+ conceptual/)
    for (const id of ['dividend-flow-simulator', 'reinvest-or-payout-calculator', 'liability-separation-calculator']) expect(badge(id)).toMatch(/Not legal or tax advice/)
    expect(badge('dividend-flow-simulator')).toMatch(/Tax between companies is set by national law; the default 0% is an assumption\. In the US the deduction depends on ownership share, holding period and financing/)
    expect(badge('tunneling-incentive-calculator')).toMatch(/Nothing in the source collection alleges that Tsutsumi, Li or any other person named here tunnelled value/)
    expect(badge('control-premium-chart')).toMatch(/One study, two different measures, as quoted by Schneider \(2013\); not current market data/)
  })

  it('cover renders an SVG with a description and no NaN', () => {
    const { container } = render(<CompaniesThatOwnCompaniesCover />)
    expect(container.querySelector('svg desc')?.textContent).toMatch(/small block on a lever lifting a stack of boxes/)
    expect(container.textContent).not.toMatch(/NaN|undefined/)
  })

  it('static figures carry their numbers: F1 Hadley, F2 Kokudo summary, F6 ten premia, F7 overstatement, F9 float', () => {
    const f1 = render(<CompaniesThatOwnCompaniesVisual id="holding-pyramid-diagram" />)
    const t1 = text(f1.container)
    for (const s of ['×1.96', '×3.84', '×7.54', '51%', '26.0%', '13.3%']) expect(t1).toContain(s)
    expect(f1.container.querySelector('svg')?.getAttribute('aria-label')).toMatch(/Controlled assets per unit owned: 1\.00 times, 1\.96 times, 3\.84 times, 7\.54 times/)
    f1.unmount()
    const f2 = render(<CompaniesThatOwnCompaniesVisual id="kokudo-seibu-chain" />)
    const t2 = text(f2.container)
    expect(t2).toContain('Control 40% (weakest link) · cash-flow right 19.5% · wedge ×2.05')
    for (const s of ['40%', '48.7%', '100%', '19.48%', 'minority']) expect(t2).toContain(s)
    f2.unmount()
    const f6 = render(<CompaniesThatOwnCompaniesVisual id="control-premium-chart" />)
    const label = f6.container.querySelector('svg')?.getAttribute('aria-label') ?? ''
    for (const s of ['Mexico: block premium 34%, voting premium 36%', 'Chile: block premium 15%, voting premium 23%', 'Brazil: block premium 65%, voting premium 23%', 'Korea: block premium 16%, voting premium 29%', 'United States: block premium 2%, voting premium 2%'])
      expect(label).toContain(s)
    f6.unmount()
    const f7 = render(<CompaniesThatOwnCompaniesVisual id="cross-holding-diagram" />)
    const t7 = text(f7.container)
    for (const s of ['133.3', '266.7', '33.3%', 'real businesses 200']) expect(t7).toContain(s)
    f7.unmount()
    const f9 = render(<CompaniesThatOwnCompaniesVisual id="berkshire-capital-flow-diagram" />)
    const t9 = text(f9.container)
    for (const s of ['17 staff, 6 officers', '$0.039bn', '$1.6bn', '$28bn', '$66bn', 'real liabilities']) expect(t9).toContain(s)
  })

  it('I1 ownership chain: Kokudo defaults, Hadley and Li presets, Custom on edit, tie, 4th link, dual class, clamp, revert, reset', () => {
    render(<CompaniesThatOwnCompaniesVisual id="ownership-chain-explorer" />)
    const f = fig('ownership-chain-explorer')
    expect(statValue(f, 'Cash-flow right')).toBe('19.48%')
    expect(statValue(f, 'Control')).toBe('40.0%')
    expect(statValue(f, 'Wedge')).toBe('2.05×')
    expect(statValue(f, 'Control leverage')).toBe('5.13×')
    expect(within(f).getByTestId('i1-state').dataset.state).toBe('MINORITY_LINK')
    expect(text(within(f).getByTestId('i1-minority'))).toMatch(/Link 1 \(40%\) is not a majority.*Link 2 \(48\.7%\) is not a majority/)
    // adding a 4th link at 100% leaves the cash-flow right unchanged
    type(field(f, /^Number of links/), '4')
    expect(statValue(f, 'Cash-flow right')).toBe('19.48%')
    expect(within(f).getByTestId('i1-preset').textContent).toMatch(/Custom/)
    // Hadley
    press(f, 'Hadley')
    expect(statValue(f, 'Cash-flow right')).toBe('13.27%')
    expect(statValue(f, 'Control')).toBe('51.0%')
    expect(statValue(f, 'Wedge')).toBe('3.84×')
    expect(statValue(f, 'Control leverage')).toBe('7.54×')
    expect(within(f).getByTestId('i1-state').dataset.state).toBe('MAJORITY_CHAIN')
    expect(within(f).queryByTestId('i1-minority')).toBeNull()
    // editing any stake switches to Custom; exactly 50% is a tie, 50.1% is a majority
    type(field(f, /^Link 1:/), '50')
    expect(within(f).getByTestId('i1-preset').textContent).toMatch(/Custom/)
    expect(text(within(f).getByTestId('i1-minority'))).toMatch(/Link 1 \(50%\) is exactly half: a tie, not a majority/)
    type(field(f, /^Link 1:/), '50.1')
    expect(within(f).queryByTestId('i1-minority')).toBeNull()
    // Li Ka-shing
    press(f, 'Li')
    expect(statValue(f, 'Cash-flow right')).toBe('22.40%')
    expect(statValue(f, 'Control')).toBe('22.4%')
    expect(statValue(f, 'Wedge')).toBe('1.00×')
    expect(statValue(f, 'Control leverage')).toBe('4.46×')
    expect(text(within(f).getByTestId('i1-minority'))).toMatch(/Link 1 \(22\.4%\) is not a majority/)
    // clamp (min 1%), invalid input reverts
    type(field(f, /^Link 1:/), '0')
    expect(field(f, /^Link 1:/).value).toBe('1')
    expect(statValue(f, 'Cash-flow right')).toBe('1.00%')
    type(field(f, /^Link 1:/), 'abc')
    expect(field(f, /^Link 1:/).value).toBe('1')
    type(field(f, /^Link 1:/), '')
    expect(field(f, /^Link 1:/).value).toBe('1')
    // dual class: s = one third -> 16.7% of the capital for 50% of the votes, x3.0
    press(f, 'On')
    expect(statValue(f, 'Capital needed for 50% of the votes')).toBe('16.7%')
    expect(statValue(f, /^Capital per vote/)).toBe('×3.0')
    type(field(f, /^Voting share of capital/), '50')
    expect(statValue(f, 'Capital needed for 50% of the votes')).toBe('25.0%')
    // reset -> Kokudo preset, dual off
    press(f, /Reset to defaults/)
    expect(statValue(f, 'Cash-flow right')).toBe('19.48%')
    expect(within(f).getByTestId('i1-preset').textContent).toMatch(/Kokudo–Seibu \(source data\)/)
    expect(within(f).queryByText('Capital needed for 50% of the votes')).toBeNull()
  })

  it('I2 dividend flow: defaults, conservation, tax 10%, full payout, stops, NO_PROFIT, clamp, revert, reset', () => {
    render(<CompaniesThatOwnCompaniesVisual id="dividend-flow-simulator" />)
    const f = fig('dividend-flow-simulator')
    expect(statValue(f, 'Owner’s cash')).toBe('3.90')
    expect(statValue(f, 'Direct-ownership equivalent')).toBe('7.79')
    expect(statValue(f, 'Cash gap vs direct')).toBe('3.90')
    expect(statValue(f, 'Retained inside the group')).toBe('75.00')
    expect(text(within(f).getByText('Retained inside the group').nextElementSibling!.nextElementSibling as HTMLElement)).toBe('operating 50.00 · middle 25.00 · top 0.00')
    expect(statValue(f, 'Paid to other shareholders')).toBe('20.13')
    expect(statValue(f, 'Owner’s cash-flow right')).toBe('19.48%')
    expect(text(within(f).getByTestId('i2-total'))).toBe('Total 100.00 = the profit 100.00')
    type(field(f, /^Tax on intercompany dividends/), '10')
    expect(statValue(f, 'Owner’s cash')).toBe('3.16')
    expect(text(within(f).getByTestId('i2-total'))).toBe('Total 100.00 = the profit 100.00')
    type(field(f, /^Tax on intercompany dividends/), '0')
    // all payouts 100% and t = 0: owner 15.58, gap exactly 0.00
    type(field(f, /^Payout, operating/), '100')
    type(field(f, /^Payout, middle/), '100')
    expect(statValue(f, 'Owner’s cash')).toBe('15.58')
    expect(statValue(f, 'Cash gap vs direct')).toBe('0.00')
    // a layer that pays nothing stops the cash
    type(field(f, /^Payout, middle/), '0')
    expect(within(f).getByTestId('i2-state').dataset.state).toBe('STOPS')
    expect(text(within(f).getByTestId('i2-state'))).toMatch(/Cash stops at the middle company/)
    expect(statValue(f, 'Owner’s cash')).toBe('0.00')
    // no profit
    type(field(f, /^Bottom-company profit/), '0')
    expect(within(f).getByTestId('i2-state').dataset.state).toBe('NO_PROFIT')
    expect(text(f)).toMatch(/—: no profit to distribute/)
    expect(text(f)).not.toMatch(/NaN|Infinity/)
    // clamp and invalid input
    type(field(f, /^Bottom-company profit/), '5000')
    expect(field(f, /^Bottom-company profit/).value).toBe('1,000')
    type(field(f, /^Bottom-company profit/), 'lots')
    expect(field(f, /^Bottom-company profit/).value).toBe('1,000')
    press(f, /Reset to defaults/)
    expect(statValue(f, 'Owner’s cash')).toBe('3.90')
    expect(field(f, /^Bottom-company profit/).value).toBe('100')
  })

  it('I3 cross-shareholdings: defaults, identity, ring, Phase A keiretsu presets, undefined overstatement, clamp, reset', () => {
    render(<CompaniesThatOwnCompaniesVisual id="cross-shareholding-calculator" />)
    const f = fig('cross-shareholding-calculator')
    expect(statValue(f, 'Market value V_A')).toBe('133.3')
    expect(statValue(f, 'Market value V_B')).toBe('133.3')
    expect(statValue(f, 'Sum of market values')).toBe('266.7')
    expect(statValue(f, 'Real business value')).toBe('200.0')
    expect(statValue(f, 'Overstatement')).toBe('33.3%')
    expect(statValue(f, 'Outside shareholders’ value')).toBe('200.0')
    expect(text(f)).toMatch(/✓ identity holds/)
    // Phase A presets: 53.8, 37.0, 23.5, 16.3 with the caveat label
    const presets: [string, string, string][] = [['35%', '35', '53.8%'], ['27%', '27', '37.0%'], ['19%', '19', '23.5%'], ['14%', '14', '16.3%']]
    for (const [btn, x, over] of presets) {
      press(f, btn)
      expect(field(f, /^Cross-holding x/).value).toBe(x)
      expect(statValue(f, 'Overstatement')).toBe(over)
      expect(text(within(f).getByTestId('i3-preset'))).toContain(`overstatement x/(1 − x) = ${over}`)
      expect(text(within(f).getByTestId('i3-preset'))).toContain('Group averages read as a symmetric ring — an approximation.')
    }
    // editing x leaves the preset
    type(field(f, /^Cross-holding x/), '25')
    expect(within(f).queryByTestId('i3-preset')).toBeNull()
    // ring of three with x = 20%
    press(f, 'Three-firm ring')
    type(field(f, /^Cross-holding x/), '20')
    expect(statValue(f, 'Market value V_A')).toBe('166.7')
    expect(statValue(f, 'Market value V_C')).toBe('166.7')
    expect(statValue(f, 'Sum of market values')).toBe('500.0')
    expect(statValue(f, 'Real business value')).toBe('300.0')
    expect(statValue(f, 'Overstatement')).toBe('66.7%')
    expect(statValue(f, 'Outside shareholders’ value')).toBe('300.0')
    expect(within(f).queryByRole('button', { name: '35%' })).toBeNull()
    // ring x slider is capped at 49%
    type(field(f, /^Cross-holding x/), '60')
    expect(field(f, /^Cross-holding x/).value).toBe('49')
    expect(text(f)).toMatch(/Maximum 49% in a ring/)
    // no real business: undefined, never NaN
    press(f, 'Two firms')
    type(field(f, /^Firm A’s own business/), '0')
    type(field(f, /^Firm B’s own business/), '0')
    expect(statValue(f, 'Overstatement')).toBe('Undefined')
    expect(text(f)).toMatch(/Undefined: no real business/)
    expect(text(f)).not.toMatch(/NaN|Infinity/)
    // pair maximum x = 60%: overstatement 150%
    type(field(f, /^Firm A’s own business/), '100')
    type(field(f, /^Cross-holding x/), '99')
    expect(field(f, /^Cross-holding x/).value).toBe('60')
    press(f, /Reset to defaults/)
    expect(statValue(f, 'Overstatement')).toBe('33.3%')
    type(field(f, /^Cross-holding x/), '60')
    expect(statValue(f, 'Overstatement')).toBe('150.0%')
    type(field(f, /^Cross-holding x/), 'x')
    expect(field(f, /^Cross-holding x/).value).toBe('60')
  })

  it('I4 tunnelling: defaults incl. Phase A outsiders’ net loss, delta 0, flip past 51.3%, indifferent, no transfer, none, reset', () => {
    render(<CompaniesThatOwnCompaniesVisual id="tunneling-incentive-calculator" />)
    const f = fig('tunneling-incentive-calculator')
    expect(statValue(f, 'Controller’s gain')).toBe('+12.52')
    expect(statValue(f, 'Outside owners whose claims run through the source company lose')).toBe('80.52')
    expect(statValue(f, 'Outside owners of the destination gain')).toBe('48.00')
    expect(statValue(f, 'Value destroyed')).toBe('20.00')
    expect(statValue(f, 'Outsiders’ net loss')).toBe('32.52')
    expect(statValue(f, /^Break-even destruction/)).toBe('51.3%')
    expect(within(f).getByTestId('i4-state').dataset.state).toBe('PROFITABLE')
    type(field(f, /^Share of value destroyed/), '0')
    expect(statValue(f, 'Controller’s gain')).toBe('+20.52')
    type(field(f, /^Share of value destroyed/), '51')
    expect(within(f).getByTestId('i4-state').dataset.state).toBe('PROFITABLE')
    type(field(f, /^Share of value destroyed/), '52')
    expect(within(f).getByTestId('i4-state').dataset.state).toBe('UNPROFITABLE')
    expect(statValue(f, 'Controller’s gain')).toMatch(/^−/)
    // equal cash-flow shares and no destruction: indifferent, gain 0.00
    type(field(f, /^Controller’s cash-flow share in the source/), '50')
    type(field(f, /^Controller’s cash-flow share in the destination/), '50')
    type(field(f, /^Share of value destroyed/), '0')
    expect(within(f).getByTestId('i4-state').dataset.state).toBe('INDIFFERENT')
    expect(statValue(f, 'Controller’s gain')).toBe('0.00')
    // c_high below c_low: break-even negative -> "None" with explanation
    type(field(f, /^Controller’s cash-flow share in the destination/), '30')
    expect(statValue(f, /^Break-even destruction/)).toBe('None')
    expect(text(f)).toMatch(/Moving value this way never pays the controller; reverse the direction/)
    // T = 0
    type(field(f, /^Value moved/), '0')
    expect(within(f).getByTestId('i4-state').dataset.state).toBe('NO_TRANSFER')
    // clamp / revert / reset
    type(field(f, /^Value moved/), '99999')
    expect(field(f, /^Value moved/).value).toBe('1,000')
    type(field(f, /^Value moved/), 'many')
    expect(field(f, /^Value moved/).value).toBe('1,000')
    press(f, /Reset to defaults/)
    expect(statValue(f, 'Controller’s gain')).toBe('+12.52')
    expect(field(f, /^Controller’s cash-flow share in the source/).value).toBe('19.48')
  })

  it('I5 reinvest or pay out: defaults, overhead flips at the break-even, r_out, edges', () => {
    render(<CompaniesThatOwnCompaniesVisual id="reinvest-or-payout-calculator" />)
    const f = fig('reinvest-or-payout-calculator')
    expect(statValue(f, /^Pay-out path/)).toBe('4.66×')
    expect(statValue(f, /^Retain path/)).toBe('5.58×')
    expect(statValue(f, 'Deferral advantage')).toBe('+0.92')
    expect(statValue(f, 'Deferred tax owed at the end')).toBe('1.15')
    expect(statValue(f, 'Overhead that cancels the advantage')).toBe('1.03%')
    expect(within(f).getByTestId('i5-verdict').dataset.state).toBe('RETAIN_BETTER')
    expect(within(f).getByTestId('i5-regime').dataset.regime).toBe('A')
    // overhead: 0.5% -> retain 5.11; 2% -> 3.93, pay out better; the verdict flips at the displayed 1.03%
    type(field(f, /^Holding overhead/), '0.5')
    expect(statValue(f, /^Retain path/)).toBe('5.11×')
    type(field(f, /^Holding overhead/), '1')
    expect(within(f).getByTestId('i5-verdict').dataset.state).toBe('RETAIN_BETTER')
    type(field(f, /^Holding overhead/), '1.05')
    expect(within(f).getByTestId('i5-verdict').dataset.state).toBe('PAYOUT_BETTER')
    type(field(f, /^Holding overhead/), '2')
    expect(statValue(f, /^Retain path/)).toBe('3.93×')
    expect(within(f).getByTestId('i5-verdict').dataset.state).toBe('PAYOUT_BETTER')
    // the break-even overhead does not depend on the overhead input
    expect(statValue(f, 'Overhead that cancels the advantage')).toBe('1.03%')
    type(field(f, /^Holding overhead/), '0')
    // a better outside return beats deferral, and no overhead can rescue retaining
    press(f, 'Different return outside')
    expect(statValue(f, /^Pay-out path/)).toBe('9.65×')
    expect(within(f).getByTestId('i5-verdict').dataset.state).toBe('PAYOUT_BETTER')
    expect(statValue(f, 'Overhead that cancels the advantage')).toBe('None')
    expect(text(f)).toMatch(/retaining loses even with no overhead/)
    press(f, 'Same return outside')
    // horizon table: T 5 -> 0.02 / 0.33%; T 10 -> 0.12 / 0.63%; T 30 -> 4.10 / 1.27%
    for (const [T, advS, be] of [['5', '+0.02', '0.33%'], ['10', '+0.12', '0.63%'], ['30', '+4.10', '1.27%']]) {
      type(field(f, /^Years/), T)
      expect(statValue(f, 'Deferral advantage')).toBe(advS)
      expect(statValue(f, 'Overhead that cancels the advantage')).toBe(be)
    }
    // edges: T = 1 and T = 0 -> equal; tau = 0 -> equal, "no tax to defer"
    type(field(f, /^Years/), '1')
    expect(within(f).getByTestId('i5-verdict').dataset.state).toBe('EQUAL')
    type(field(f, /^Years/), '0')
    expect(within(f).getByTestId('i5-verdict').dataset.state).toBe('EQUAL')
    type(field(f, /^Years/), '20')
    type(field(f, /^Owner’s tax rate/), '0')
    expect(within(f).getByTestId('i5-verdict').dataset.state).toBe('EQUAL')
    expect(statValue(f, 'Overhead that cancels the advantage')).toBe('None')
    expect(text(f)).toMatch(/no tax to defer/)
    // clamp / revert / reset
    type(field(f, /^Years/), '500')
    expect(field(f, /^Years/).value).toBe('50')
    type(field(f, /^Years/), 'soon')
    expect(field(f, /^Years/).value).toBe('50')
    press(f, /Reset to defaults/)
    expect(field(f, /^Years/).value).toBe('20')
    expect(field(f, /^Owner’s tax rate/).value).toBe('20')
    expect(statValue(f, 'Deferral advantage')).toBe('+0.92')
    expect(text(f)).not.toMatch(/NaN|Infinity/)
  })

  it('I5 Phase A tax regimes A-E: horizon values, break-even years, tau presets, assumption labels', () => {
    render(<CompaniesThatOwnCompaniesVisual id="reinvest-or-payout-calculator" />)
    const f = fig('reinvest-or-payout-calculator')
    const regime = () => within(f).getByTestId('i5-regime')
    const advAt = (T: string) => {
      type(field(f, /^Years/), T)
      return statValue(f, 'Deferral advantage')
    }
    // A: 0.02 / 4.10 at T 5 / 30; years until retaining wins
    expect(advAt('5')).toBe('+0.02')
    expect(advAt('30')).toBe('+4.10')
    expect(statValue(f, 'Years until retaining wins')).toBe('2 years')
    // B untaxed company profit: 0.11 / 5.91
    press(f, 'B')
    expect(regime().dataset.regime).toBe('B')
    expect(text(regime())).toMatch(/untaxed company profit/)
    expect(advAt('5')).toBe('+0.11')
    expect(advAt('30')).toBe('+5.91')
    // C US C corp 21% a year: tau preset 23.8; -0.09 / -1.36; break-even 105 years
    press(f, 'C')
    expect(field(f, /^Owner’s tax rate/).value).toBe('23.8')
    expect(text(regime())).toMatch(/US C corporation taxed 21% a year/)
    expect(text(regime())).toMatch(/checked 2026-12-21/)
    expect(advAt('5')).toBe('−0.09')
    expect(advAt('30')).toBe('−1.36')
    expect(statValue(f, 'Years until retaining wins')).toBe('105 years')
    expect(within(f).getByTestId('i5-verdict').dataset.state).toBe('PAYOUT_BETTER')
    // regime-A-only outputs are not shown in B-E, and the different-return toggle is disabled
    expect(within(f).queryByText('Deferred tax owed at the end')).toBeNull()
    expect(within(f).queryByText('Overhead that cancels the advantage')).toBeNull()
    expect(within(f).getByTestId('i5-alt-disabled')).toBeTruthy()
    expect(within(f).queryByRole('button', { name: 'Different return outside' })).toBeNull()
    // D 21% at liquidation: -0.08 / 1.85; break-even 19 years (retaining loses for the first 18)
    press(f, 'D')
    expect(field(f, /^Owner’s tax rate/).value).toBe('23.8')
    expect(advAt('5')).toBe('−0.08')
    expect(advAt('30')).toBe('+1.85')
    expect(statValue(f, 'Years until retaining wins')).toBe('19 years')
    expect(text(f)).toMatch(/equal or behind for the first 18 years/)
    // the user may change tau freely in a regime that presets it
    type(field(f, /^Owner’s tax rate/), '30')
    expect(field(f, /^Owner’s tax rate/).value).toBe('30')
    // E held until death: tau 20% again -> 0.14 / 7.39
    type(field(f, /^Owner’s tax rate/), '20')
    press(f, 'E')
    expect(text(regime())).toMatch(/basis steps up/)
    expect(advAt('5')).toBe('+0.14')
    expect(advAt('30')).toBe('+7.39')
    // overhead still applies in B-E
    type(field(f, /^Holding overhead/), '5')
    expect(Number(statValue(f, 'Deferral advantage').replace('−', '-'))).toBeLessThan(7.39)
    // never within 200 years
    press(f, 'C')
    type(field(f, /^Holding overhead/), '0')
    type(field(f, /^Return inside the group/), '0')
    expect(statValue(f, 'Years until retaining wins')).toBe('Not within 200 years')
    // back to A: the different-return option returns
    press(f, 'A')
    expect(within(f).getByRole('button', { name: 'Different return outside' })).toBeTruthy()
    press(f, /Reset to defaults/)
    expect(regime().dataset.regime).toBe('A')
    expect(statValue(f, 'Deferral advantage')).toBe('+0.92')
  })

  it('I6 liability separation: defaults, guarantee table, neutralised, no risk, clamp, revert, reset', () => {
    render(<CompaniesThatOwnCompaniesVisual id="liability-separation-calculator" />)
    const f = fig('liability-separation-calculator')
    expect(statValue(f, /^Parent’s expected loss/)).toBe('5.00')
    expect(statValue(f, 'Same activity inside the parent')).toBe('25.00')
    expect(statValue(f, 'Protection value')).toBe('20.00')
    expect(statValue(f, 'Creditors’ expected loss')).toBe('20.00')
    expect(statValue(f, 'Creditors’ required spread')).toBe('5.00 pp')
    expect(within(f).getByTestId('i6-state').dataset.state).toBe('PROTECTS')
    const table: [string, string, string][] = [['100', '10.00', '3.75 pp'], ['200', '15.00', '2.50 pp'], ['300', '20.00', '1.25 pp']]
    for (const [G, loss, spread] of table) {
      type(field(f, /^Parent guarantee/), G)
      expect(statValue(f, /^Parent’s expected loss/)).toBe(loss)
      expect(statValue(f, 'Creditors’ required spread')).toBe(spread)
    }
    type(field(f, /^Parent guarantee/), '400')
    expect(within(f).getByTestId('i6-state').dataset.state).toBe('NEUTRALISED')
    expect(statValue(f, /^Parent’s expected loss/)).toBe('25.00')
    expect(statValue(f, 'Creditors’ required spread')).toBe('0.00 pp')
    // equality E + G = L is neutralised too; one unit less protects
    type(field(f, /^Parent guarantee/), '300')
    type(field(f, /^Loss if it fails/), '400')
    expect(within(f).getByTestId('i6-state').dataset.state).toBe('NEUTRALISED')
    type(field(f, /^Loss if it fails/), '410')
    expect(within(f).getByTestId('i6-state').dataset.state).toBe('PROTECTS')
    type(field(f, /^Probability the subsidiary fails/), '0')
    expect(within(f).getByTestId('i6-state').dataset.state).toBe('NO_RISK')
    expect(text(f)).not.toMatch(/NaN|Infinity/)
    type(field(f, /^Subsidiary’s debt/), '1')
    expect(field(f, /^Subsidiary’s debt/).value).toBe('10')
    type(field(f, /^Subsidiary’s debt/), 'n/a')
    expect(field(f, /^Subsidiary’s debt/).value).toBe('10')
    press(f, /Reset to defaults/)
    expect(statValue(f, 'Protection value')).toBe('20.00')
    expect(within(f).getByTestId('i6-state').dataset.state).toBe('PROTECTS')
  })

  it('every calculator exposes labelled ranges with aria-valuetext, and results live in an aria-live region', () => {
    for (const id of ['ownership-chain-explorer', 'dividend-flow-simulator', 'tunneling-incentive-calculator', 'cross-shareholding-calculator', 'reinvest-or-payout-calculator', 'liability-separation-calculator']) {
      const { container, unmount } = render(<CompaniesThatOwnCompaniesVisual id={id} />)
      const ranges = container.querySelectorAll<HTMLInputElement>('input[type="range"]')
      expect(ranges.length, id).toBeGreaterThan(2)
      ranges.forEach((r) => {
        expect(r.getAttribute('aria-valuetext'), id).toBeTruthy()
        expect(r.id && container.querySelector(`label[for="${r.id}"]`), id).toBeTruthy()
      })
      expect(container.querySelector('[aria-live="polite"]'), id).toBeTruthy()
      expect(container.querySelector('svg[role="img"][aria-label]'), id).toBeTruthy()
      unmount()
    }
  })
})
