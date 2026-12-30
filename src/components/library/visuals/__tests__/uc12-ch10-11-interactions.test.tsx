import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC12Visual from '../uc12'
import { VISUAL_IDS } from '../uc12-ids'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const type = (label: RegExp | string, value: string) => {
  const input = (screen.getAllByLabelText(label) as HTMLInputElement[]).find((i) => i.type === 'text')!
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const ids = [...VISUAL_IDS].filter((id) => /^[fi](10|11)-/.test(id))

describe('UC12 ch10–11 render', () => {
  it('covers all 13 ids', () => expect(ids).toHaveLength(13))
  it.each(ids)('%s renders a figure without NaN', (id) => {
    const { container } = render(<UC12Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    expect(container.querySelector('svg[role="img"], [role="img"], [role="group"]')).not.toBeNull()
    clean(container)
  })
})

describe('UC12 ch10 interactives', () => {
  it('i10-1 default readouts, alpha leaves the fund unchanged, no-tangency message, reset', () => {
    const { container } = render(<UC12Visual id="i10-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('63.4%, 36.6%')
    expect(t()).toContain('10.20%')
    expect(t()).toContain('15.90%')
    expect(t()).toContain('0.453')
    expect(t()).toContain('0.712')
    expect(t()).toContain('8.12%')
    expect(t()).toContain('Fund weights do not depend on α')
    type(/Risk aversion α/, '1')
    expect(t()).toContain('63.4%, 36.6%')
    expect(t()).toContain('leveraged')
    expect(t()).toContain('1.424')
    type(/Riskless rate/, '10')
    expect(t()).toContain('No tangency fund')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('63.4%, 36.6%')
    expect(t()).not.toContain('No tangency fund')
  })
  it('i10-2 default readouts, verdicts, undefined optimum', () => {
    const { container } = render(<UC12Visual id="i10-2" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('0.3125')
    expect(t()).toContain('0.2000')
    expect(t()).toContain('0.0313')
    expect(t()).toContain('0.1582')
    expect(t()).toContain('0.615')
    expect(t()).toContain('0.3556')
    expect(t()).toContain('Adding a little of this fund raises the Sharpe ratio')
    type(/Correlation ρ/, '0.95')
    type(/Fund excess return/, '1')
    expect(t()).toContain('lowers the Sharpe ratio')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('0.3556')
  })
})

describe('UC12 ch11 interactives', () => {
  it('i11-1 defaults, L = 0, the d cap note and reset', () => {
    const { container } = render(<UC12Visual id="i11-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('0.6861')
    expect(t()).toContain('0.7489')
    expect(t()).toContain('0.6770')
    expect(t()).toContain('10.6%')
    expect(t()).toContain('1.364')
    expect(t()).toContain('0.5139')
    type(/Borrowing limit L/, '0')
    expect(t()).toContain('1.000 (no borrowing)')
    expect(t()).toContain('0.0%')
    click(/Reset to defaults/)
    type(/Bad-state payoff d/, '0.1')
    expect(t()).toContain('L cannot exceed d: only riskless loans are traded.')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).not.toContain('L cannot exceed d')
    expect(t()).toContain('1.364')
  })
  it('i11-1 d = 0.6, L = 0.6', () => {
    const { container } = render(<UC12Visual id="i11-1" />)
    type(/Bad-state payoff d/, '0.6')
    type(/Borrowing limit L/, '0.6')
    expect(container.textContent).toContain('0.8284')
    expect(container.textContent).toContain('0.9314')
    expect(container.textContent).toContain('2.811')
    clean(container)
  })
  it('i11-2 defaults, d = 0.4, strategy toggle, reset', () => {
    const { container } = render(<UC12Visual id="i11-2" />)
    const t = () => container.textContent ?? ''
    for (const s of ['0.8699', '0.6165', '0.9465', '0.6932', '0.2533 (26.8% of p0)', '3.74 and 1.41', '13.0%', '0.2000', '1.267']) expect(t()).toContain(s)
    type(/Bad-state payoff d/, '0.4')
    for (const s of ['0.9201', '0.7063', '0.9821', '0.8238', '0.1583', '6.20 and 1.94', '1.055']) expect(t()).toContain(s)
    clean(container)
    expect(t()).toContain('hold gold')
    click('Off')
    expect(t()).not.toContain('hold gold')
    click(/Reset to defaults/)
    expect(t()).toContain('0.8699')
    expect(t()).toContain('hold gold')
  })
  it('i11-2 extremes of d stay finite', () => {
    const { container } = render(<UC12Visual id="i11-2" />)
    for (const v of ['0.02', '0.6', '0.05']) {
      type(/Bad-state payoff d/, v)
      clean(container)
      expect(container.textContent).not.toContain('No equilibrium')
    }
  })
})
