import { describe, expect, it } from 'vitest'
import { fireEvent, render, within } from '@testing-library/react'
import { KnowingMoreThanOneThingCover, KnowingMoreThanOneThingVisual } from '../knowing-more-than-one-thing-visuals'
import {
  KNOWING_MORE_THAN_ONE_THING_FIGURE_NUMBERS as NUM,
  KNOWING_MORE_THAN_ONE_THING_VISUALS as IDS,
} from '../knowing-more-than-one-thing-visual-ids'

/**
 * Acceptance values come from the private interactive-spec.md (and its Phase A notes), which come from the Python
 * reference model's numbers.json (Article 10).
 */

const fig = (id: string) => document.querySelector(`figure[data-figure-number="${NUM[id]}"]`) as HTMLElement
const statValue = (el: HTMLElement, label: string | RegExp) => {
  const l = within(el).getAllByText(label).find((n) => n.classList.contains('label-mono')) as HTMLElement
  return (l.nextElementSibling as HTMLElement).textContent ?? ''
}
/** The typed number field (the range input shares the label, so pick the text input). */
const field = (el: HTMLElement, label: string | RegExp) =>
  within(el)
    .getAllByLabelText(label)
    .find((n) => (n as HTMLInputElement).type === 'text') as HTMLInputElement
/** Real typing: change (sets the draft) then blur (commits: clamp, snap, or revert). */
const type = (input: HTMLInputElement, value: string) => {
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const press = (el: HTMLElement, name: RegExp | string) => fireEvent.click(within(el).getByRole('button', { name }))
const state = (el: HTMLElement, testid: string) => within(el).getByTestId(testid).dataset.state

const CALCULATORS = IDS.filter((id) => !['specialist-integrator-diagram', 'babbage-pin-chart', 'lunar-network-diagram'].includes(id))

describe('knowing-more-than-one-thing visuals (Article 10)', () => {
  it('renders all 9 ids, in order, with numbered captions and no NaN/undefined/Infinity', () => {
    expect(IDS).toHaveLength(9)
    expect(CALCULATORS).toHaveLength(6)
    IDS.forEach((id, i) => {
      expect(NUM[id]).toBe(i + 1)
      const { container, unmount } = render(<KnowingMoreThanOneThingVisual id={id} />)
      expect(container.querySelector('[data-visual-stub]')).toBeNull()
      expect(container.querySelector('figcaption')?.textContent).toMatch(new RegExp(`(Figure|Interactive) ${NUM[id]}`))
      expect(container.textContent).not.toMatch(/NaN|undefined|Infinity/)
      unmount()
    })
    expect(render(<KnowingMoreThanOneThingVisual id="no-such-id" />).container.innerHTML).toBe('')
  })

  it('every calculator carries the survivorship footnote and an interactive caption; static source data is labelled', () => {
    for (const id of CALCULATORS) {
      const { container, unmount } = render(<KnowingMoreThanOneThingVisual id={id} />)
      expect(container.textContent).toContain('Illustrative parameters; not a measured law of skills or careers. The biographies describe successful people.')
      expect(container.querySelector('figcaption')?.textContent).toMatch(/Interactive/)
      expect(container.textContent).toMatch(/Illustrative model|Source data/)
      unmount()
    }
    const b = render(<KnowingMoreThanOneThingVisual id="babbage-pin-chart" />).container
    expect(b.textContent).toMatch(/Source data/)
    expect(b.textContent).toMatch(/Costs as printed by Babbage/)
    expect(b.querySelectorAll('svg rect').length).toBeGreaterThanOrEqual(10)
  })

  it('cover renders an SVG with the specified description and no NaN', () => {
    const { container } = render(<KnowingMoreThanOneThingCover />)
    expect(container.querySelector('svg desc')?.textContent).toBe('Two overlapping squares with a highlighted overlap.')
    expect(container.textContent).not.toMatch(/NaN|undefined/)
  })

  it('F1 diagram describes both panels; F6 draws 12 nodes and all 66 links with names and birth years', () => {
    const d = render(<KnowingMoreThanOneThingVisual id="specialist-integrator-diagram" />).container
    expect(d.querySelector('svg')?.getAttribute('aria-label')).toMatch(/Left: one all-rounder.*Right: ten specialists.*integrator/)
    expect(d.textContent).toMatch(/designing the division of labour and joining the pieces/)
    const l = render(<KnowingMoreThanOneThingVisual id="lunar-network-diagram" />).container
    const svg = l.querySelector('svg') as SVGElement
    expect(svg.querySelectorAll('line')).toHaveLength(66)
    expect(svg.querySelectorAll('circle')).toHaveLength(12)
    expect(svg.getAttribute('aria-label')).toMatch(/Twelve names around a circle, every pair joined: 66 links/)
    expect(l.textContent).toMatch(/John Whitehurst/)
    expect(l.textContent).toMatch(/b\. 1713/)
    expect(l.textContent).toMatch(/66 links/)
  })

  it('I1 Babbage: defaults, wording beside the ratio, custom states, clamp, invalid input, zero-cost refusal, reset', () => {
    render(<KnowingMoreThanOneThingVisual id="babbage-pin-calculator" />)
    const f = fig('babbage-pin-calculator')
    expect(within(f).getAllByTestId('i1-row')).toHaveLength(10)
    expect(statValue(f, 'Total hours per lb')).toBe('7.6892 h')
    expect(statValue(f, 'Divided-labour cost')).toBe('12.8732 d')
    expect(statValue(f, 'Average rate required')).toBe('1.67 d/h')
    expect(statValue(f, 'One all-rounder')).toBe('46.14 d')
    expect(statValue(f, /Cost ratio/)).toBe('×3.58')
    expect(f.textContent).toMatch(/“three times and three quarters”/)
    expect(statValue(f, /Hours on tasks paid below half/)).toBe('88.1%')
    expect(state(f, 'i1-state')).toBe('DIVISION_CHEAPER')
    expect(f.textContent).toMatch(/Babbage’s estimate \(approximate\)/)
    expect(f.textContent).toMatch(/Seven processes, ten workers/)
    // clamp: rate above 20 -> 20
    const rate = () => field(f, /All-rounder’s rate/)
    type(rate(), '99')
    expect(rate().value).toBe('20')
    // invalid input reverts
    type(rate(), 'abc')
    expect(rate().value).toBe('20')
    type(rate(), '6')
    // editing a cell switches to Custom (and drops Babbage's wording)
    type(field(f, 'Heading (woman): hours per lb'), '2')
    expect(within(f).getByRole('button', { name: 'Custom' }).getAttribute('aria-pressed')).toBe('true')
    expect(f.textContent).toMatch(/Illustrative model: edited table/)
    expect(f.textContent).not.toMatch(/three times and three quarters/)
    // back to the preset restores the table
    press(f, /Babbage’s pins/)
    expect(statValue(f, 'Total hours per lb')).toBe('7.6892 h')
    // build [1,1]/[2,2]: remove 8 rows
    for (let i = 0; i < 8; i++) fireEvent.click(within(f).getAllByRole('button', { name: /^Remove/ })[0])
    expect(within(f).getAllByTestId('i1-row')).toHaveLength(2)
    const [r1, r2] = ['Tinning or whitening (woman)', 'Papering (woman)']
    type(field(f, `${r1}: hours per lb`), '1')
    type(field(f, `${r1}: cost in pence`), '2')
    type(field(f, `${r2}: hours per lb`), '1')
    type(field(f, `${r2}: cost in pence`), '2')
    type(rate(), '2')
    expect(state(f, 'i1-state')).toBe('EQUAL')
    type(rate(), '1')
    expect(state(f, 'i1-state')).toBe('SINGLE_CHEAPER')
    // an edit that would make total cost zero is refused: both cost cells to 0 -> the last keeps its value
    type(field(f, `${r1}: cost in pence`), '0')
    type(field(f, `${r2}: cost in pence`), '0')
    expect(field(f, `${r2}: cost in pence`).value).toBe('2')
    // the last row cannot be removed
    fireEvent.click(within(f).getAllByRole('button', { name: /^Remove/ })[0])
    expect(within(f).getAllByRole('button', { name: /^Remove/ })[0].hasAttribute('disabled')).toBe(true)
    // reset
    press(f, 'Reset to defaults')
    expect(within(f).getAllByTestId('i1-row')).toHaveLength(10)
    expect(statValue(f, /Cost ratio/)).toBe('×3.58')
    // chart text labels carry hours and cost per hour
    expect(f.textContent).toMatch(/4\.0000 h/)
  })

  it('I1 Phase A: pounds-per-day scale example (1, 7, 8, 100 lb a day) is off by default and labelled illustrative', () => {
    render(<KnowingMoreThanOneThingVisual id="babbage-pin-calculator" />)
    const f = fig('babbage-pin-calculator')
    expect(within(f).queryByTestId('i1-scale')).toBeNull()
    press(f, 'Scale on')
    const lbs = () => field(f, /Pounds made per day/)
    expect(lbs().value).toBe('8')
    expect(statValue(f, 'Divided, per lb')).toBe('47.2 d')
    expect(statValue(f, 'All-rounders, per lb')).toBe('54.0 d')
    expect(f.textContent).toMatch(/13 specialists/)
    expect(state(f, 'i1-scale-state')).toBe('DIVISION_CHEAPER')
    type(lbs(), '1')
    expect(statValue(f, 'Divided, per lb')).toBe('329.5 d')
    expect(statValue(f, 'All-rounders, per lb')).toBe('72.0 d')
    expect(state(f, 'i1-scale-state')).toBe('ALL_ROUNDER_CHEAPER')
    type(lbs(), '7')
    expect(statValue(f, 'Divided, per lb')).toBe('53.9 d')
    expect(statValue(f, 'All-rounders, per lb')).toBe('51.4 d')
    type(lbs(), '100')
    expect(statValue(f, 'Divided, per lb')).toBe('14.1 d')
    expect(statValue(f, 'All-rounders, per lb')).toBe('46.8 d')
    expect(within(f).getByTestId('i1-scale').textContent).toMatch(/illustrative assumptions/i)
    type(lbs(), '999')
    expect(lbs().value).toBe('200')
    press(f, 'Scale off')
    expect(within(f).queryByTestId('i1-scale')).toBeNull()
  })

  it('I2 complementarity: defaults, gamma = 0, gamma = gamma*, a·b = 0, clamp, invalid input, reset', () => {
    render(<KnowingMoreThanOneThingVisual id="complementarity-explorer" />)
    const f = fig('complementarity-explorer')
    expect(statValue(f, 'Value of both (V)')).toBe('120')
    expect(statValue(f, 'Synergy γab')).toBe('20')
    expect(statValue(f, 'Net of both')).toBe('20')
    expect(statValue(f, 'Net of A only')).toBe('10')
    expect(statValue(f, 'Net of B only')).toBe('−10')
    expect(statValue(f, /Break-even interaction/)).toBe('0.10')
    expect(state(f, 'i2-type')).toBe('COMPLEMENTS')
    expect(state(f, 'i2-verdict')).toBe('WORTH_LEARNING_BOTH')
    const g = () => field(f, /Interaction \(γ\)/)
    type(g(), '0')
    expect(statValue(f, 'Net of both')).toBe('0')
    expect(state(f, 'i2-verdict')).toBe('SPECIALISE')
    expect(state(f, 'i2-type')).toBe('UNRELATED')
    type(g(), '0.1')
    expect(state(f, 'i2-verdict')).toBe('INDIFFERENT')
    type(g(), '-0.2')
    expect(state(f, 'i2-type')).toBe('SUBSTITUTES')
    type(g(), '5')
    expect(g().value).toBe('0.5')
    type(g(), 'abc')
    expect(g().value).toBe('0.5')
    type(field(f, /Skill level in A/), '0')
    expect(statValue(f, /Break-even interaction/)).toBe('—')
    press(f, 'Reset to defaults')
    expect(statValue(f, /Break-even interaction/)).toBe('0.10')
    expect(g().value).toBe('0.2')
  })

  it('I3 allocation: three presets, jump threshold (0.0003 corner, 0.0004 interior), ~31% caption, clamp, invalid, reset', () => {
    render(<KnowingMoreThanOneThingVisual id="learning-allocation-frontier" />)
    const f = fig('learning-allocation-frontier')
    expect(statValue(f, 'Best share of time in A')).toBe('50.0%')
    expect(statValue(f, 'Best value')).toBe('44.72')
    expect(statValue(f, 'Value if all time goes to A')).toBe('31.62')
    expect(statValue(f, 'Gain over the best specialisation')).toBe('+41.4%')
    expect(state(f, 'i3-state')).toBe('COMBINE')
    expect(within(f).getByTestId('i3-preset-name').textContent).toMatch(/Diminishing returns/)
    press(f, 'Convex')
    expect(statValue(f, 'Best share of time in A')).toBe('100.0%')
    expect(statValue(f, 'Best value')).toBe('3,981.07')
    expect(statValue(f, 'Value if all time goes to B')).toBe('2,388.64')
    expect(state(f, 'i3-state')).toBe('SPECIALISE_A')
    press(f, 'Convex + γ')
    expect(statValue(f, 'Best share of time in A')).toBe('64.5%')
    expect(statValue(f, 'Best value')).toBe('4,392.70')
    expect(state(f, 'i3-state')).toBe('COMBINE')
    expect(f.textContent).toMatch(/An interaction that looks tiny in these units supplies ~31% of value\./)
    const g = () => field(f, /Interaction \(γ\)/)
    type(g(), '0.0003')
    expect(state(f, 'i3-state')).toBe('SPECIALISE_A')
    expect(statValue(f, 'Best share of time in A')).toBe('100.0%')
    type(g(), '0.0004')
    expect(state(f, 'i3-state')).toBe('COMBINE')
    expect(within(f).getByRole('button', { name: 'Convex + γ' }).getAttribute('aria-pressed')).toBe('false')
    expect(f.textContent).toMatch(/0\.000334/)
    // equal prices: beta = 1 -> indifferent; beta = 1.2 -> either corner
    type(g(), '0')
    type(field(f, /Price of skill B/), '1')
    type(field(f, /Curvature/), '1')
    expect(state(f, 'i3-state')).toBe('INDIFFERENT')
    type(field(f, /Curvature/), '1.2')
    expect(state(f, 'i3-state')).toBe('SPECIALISE_EITHER')
    // clamp and invalid input
    type(field(f, /Total learning hours/), '999999')
    expect(field(f, /Total learning hours/).value).toBe('10,000')
    type(field(f, /Total learning hours/), 'x')
    expect(field(f, /Total learning hours/).value).toBe('10,000')
    press(f, 'Reset to defaults')
    expect(statValue(f, 'Best share of time in A')).toBe('50.0%')
  })

  it('I4 recombination: defaults, n = 2/6/20/40/200, club toggle, clamp, invalid, reset', () => {
    render(<KnowingMoreThanOneThingVisual id="recombination-calculator" />)
    const f = fig('recombination-calculator')
    expect(statValue(f, 'Possible pairs')).toBe('66')
    expect(statValue(f, 'New pairs from the next skill')).toBe('+12')
    expect(statValue(f, 'Depth quality q')).toBe('0.40')
    expect(statValue(f, 'Expected fruitful pairs')).toBe('0.528')
    expect(statValue(f, /Ceiling/)).toBe('1.6')
    expect(statValue(f, 'Share of the ceiling')).toBe('33.0%')
    const n = () => field(f, /Number of skills/)
    for (const [v, e, share] of [
      ['2', '0.032', '2.0%'],
      ['6', '0.245', '15.3%'],
      ['20', '0.776', '48.5%'],
      ['40', '1.083', '67.7%'],
      ['200', '1.472', '92.0%'],
    ]) {
      type(n(), v)
      expect(statValue(f, 'Expected fruitful pairs')).toBe(e)
      expect(statValue(f, 'Share of the ceiling')).toBe(share)
    }
    type(n(), '999')
    expect(n().value).toBe('200')
    type(n(), 'abc')
    expect(n().value).toBe('200')
    press(f, 'Reset to defaults')
    press(f, 'Club of experts')
    expect(statValue(f, 'Possible pairs')).toBe('66')
    expect(statValue(f, 'Expected fruitful pairs')).toBe('3.300')
    expect(statValue(f, /Ceiling/)).toBe('No ceiling')
    expect(statValue(f, 'Share of the ceiling')).toBe('—')
    press(f, 'One mind')
    expect(statValue(f, /Ceiling/)).toBe('1.6')
  })

  it('I5 weakest link: defaults, gains, ties, parallel attempts toggle (0.6075 vs 0.486), k, clamp, reset', () => {
    render(<KnowingMoreThanOneThingVisual id="weakest-link-calculator" />)
    const f = fig('weakest-link-calculator')
    expect(within(f).getByTestId('i5-success').textContent).toBe('40.5%')
    expect(statValue(f, 'Average quality')).toBe('76.7%')
    expect(within(f).getByTestId('i5-gain-1').textContent).toBe('+4.5')
    expect(within(f).getByTestId('i5-gain-2').textContent).toBe('+4.5')
    expect(within(f).getByTestId('i5-gain-3').textContent).toBe('+8.1')
    expect(statValue(f, 'Best to improve')).toBe('Component 3')
    expect(statValue(f, 'Weakest component')).toBe('Component 3')
    // optional toggle is off by default
    expect(within(f).queryByTestId('i5-parallel')).toBeNull()
    press(f, 'Two attempts')
    expect(within(f).getByTestId('i5-parallel').textContent).toBe('60.75%')
    expect(within(f).getByTestId('i5-fix').textContent).toBe('48.60%')
    expect(f.textContent).toMatch(/Costs two attempts/)
    press(f, 'One attempt')
    // balanced project: equal gains, tie goes to the lowest index
    type(field(f, 'Quality of component 3 (%)'), '90')
    expect(within(f).getByTestId('i5-gain-1').textContent).toBe(within(f).getByTestId('i5-gain-3').textContent)
    expect(statValue(f, 'Best to improve')).toBe('Component 1')
    // more components; zero quality gives zero success
    type(field(f, /Number of components/), '6')
    expect(within(f).getAllByTestId(/i5-gain-/)).toHaveLength(6)
    type(field(f, 'Quality of component 4 (%)'), '0')
    expect(within(f).getByTestId('i5-success').textContent).toBe('0.0%')
    // clamp and invalid input
    type(field(f, 'Quality of component 1 (%)'), '250')
    expect(field(f, 'Quality of component 1 (%)').value).toBe('100')
    type(field(f, 'Quality of component 1 (%)'), 'abc')
    expect(field(f, 'Quality of component 1 (%)').value).toBe('100')
    press(f, 'Reset to defaults')
    expect(within(f).getByTestId('i5-success').textContent).toBe('40.5%')
    expect(within(f).getAllByTestId(/i5-gain-/)).toHaveLength(3)
  })

  it('I6 team: defaults, integrator 50%, c = 0, AT_SEARCH_LIMIT, clamp, invalid, reset, Prony note', () => {
    render(<KnowingMoreThanOneThingVisual id="team-coordination-calculator" />)
    const f = fig('team-coordination-calculator')
    expect(statValue(f, 'Team value V(n)')).toBe('55')
    expect(statValue(f, 'Possible channels')).toBe('45')
    expect(within(f).getByTestId('i6-best-n').textContent).toBe('10')
    expect(statValue(f, 'Value at the best size')).toBe('55')
    expect(statValue(f, /Continuous optimum/)).toBe('10.5')
    expect(f.textContent).toMatch(/Ties with 11 specialists/)
    expect(state(f, 'i6-state')).toBe('LIMITED')
    expect(f.textContent).toMatch(/3,486 possible mesh channels/)
    expect(f.textContent).toMatch(/counts of possible channels in model units, not measured productivity/)
    // article values
    const n = () => field(f, /Team size/)
    for (const [v, val] of [['5', '40'], ['9', '54'], ['12', '54']]) {
      type(n(), v)
      expect(statValue(f, 'Team value V(n)')).toBe(val)
    }
    // integrator 50%: best 20, value 90, 190 channels at n = 20
    press(f, 'Integrator 50%')
    expect(within(f).getByTestId('i6-best-n').textContent).toBe('20')
    expect(statValue(f, 'Value at the best size')).toBe('90')
    type(n(), '20')
    expect(statValue(f, 'Possible channels')).toBe('190')
    expect(statValue(f, 'Team value V(n)')).toBe('90')
    press(f, 'No integrator')
    // c = 0: no coordination limit
    type(field(f, /Cost per channel/), '0')
    expect(state(f, 'i6-state')).toBe('NO_COORDINATION_LIMIT')
    expect(within(f).getByTestId('i6-best-n').textContent).toBe('—')
    // d = 50, c = 0.1: the search limit, never "200 is the optimum"
    type(field(f, /Value per specialist/), '50')
    type(field(f, /Cost per channel/), '0.1')
    expect(state(f, 'i6-state')).toBe('AT_SEARCH_LIMIT')
    expect(within(f).getByTestId('i6-best-n').textContent).toBe('200+ (beyond the calculator’s range)')
    expect(statValue(f, 'Value at the best size')).toBe('—')
    expect(f.textContent).toMatch(/200 is not the optimum/)
    // clamp and invalid input
    type(n(), '500')
    expect(n().value).toBe('60')
    type(n(), 'abc')
    expect(n().value).toBe('60')
    press(f, 'Reset to defaults')
    expect(statValue(f, 'Team value V(n)')).toBe('55')
    expect(n().value).toBe('10')
  })

  it('every slider exposes aria-valuetext and every result grid is a polite live region', () => {
    for (const id of CALCULATORS) {
      const { container, unmount } = render(<KnowingMoreThanOneThingVisual id={id} />)
      const ranges = container.querySelectorAll('input[type="range"]')
      expect(ranges.length).toBeGreaterThan(0)
      ranges.forEach((r) => expect(r.getAttribute('aria-valuetext')).toBeTruthy())
      expect(container.querySelector('[aria-live="polite"]')).not.toBeNull()
      unmount()
    }
  })
})
