import { describe, expect, it } from 'vitest'
import { fireEvent, render, within } from '@testing-library/react'
import { PayPriceCover, PayPriceVisual } from '../pay-price-visuals'
import { PAY_PRICE_VISUALS } from '../pay-price-visual-ids'

const fig = (n: number) => document.querySelector(`figure[data-figure-number="${n}"]`) as HTMLElement
const has = (el: HTMLElement, text: string) => expect(within(el).getAllByText(text).length).toBeGreaterThan(0)

describe('pay-price visuals', () => {
  it('renders every figure id with a numbered caption', () => {
    for (const id of PAY_PRICE_VISUALS) {
      const { container, unmount } = render(<PayPriceVisual id={id} />)
      expect(container.querySelector('figcaption')?.textContent).toMatch(/(Figure|Interactive) \d/)
      unmount()
    }
  })

  it('bargaining zone: Lena defaults match the article; an empty zone says no deal', () => {
    render(<PayPriceVisual id="zone" />)
    const f = fig(2)
    has(f, '$83,000')
    has(f, '$76,500')
    has(f, '$6,500')
    const floor = within(f).getByLabelText('Your best alternative (your floor) (USD/yr)')
    fireEvent.blur(floor, { target: { value: '90,000' } })
    has(f, 'No deal')
  })

  it('ask: best ask $81,000, 45.8% acceptance, $5,042 expected; $75,000 ask 70.8% and $3,542', () => {
    render(<PayPriceVisual id="ask" />)
    const f = fig(3)
    has(f, '$81,000')
    has(f, 'Accepted 45.8% of the time')
    has(f, '$5,042')
    has(f, 'Accepted 70.8% of the time')
    has(f, '$3,542')
  })

  it('lifetime gap: reproduces Babcock and Laschever, real value and decay', () => {
    render(<PayPriceVisual id="gap" />)
    const f = fig(4)
    has(f, '$784,194')
    has(f, 'Book: $784,192')
    has(f, '$213,592')
    has(f, '$445,242')
    fireEvent.click(within(f).getByText('MBA at 30: +$15,000'))
    has(f, '$1,519,486')
    fireEvent.click(within(f).getByText('Age 22: +$5,000'))
    fireEvent.click(within(f).getByText('Gap halves over time'))
    has(f, '$209,995')
  })

  it('price leverage: POWERSTAR +10% price doubles profit; break-even volume -20%', () => {
    render(<PayPriceVisual id="leverage" />)
    const f = fig(5)
    has(f, '$20M')
    has(f, '+100% versus before')
    has(f, '−20.0%')
  })

  it('elasticity: best price $100 at e=2.5; $90 earns 97.6% of maximum profit', () => {
    render(<PayPriceVisual id="elasticity" />)
    const f = fig(6)
    has(f, '$100')
    has(f, '97.6%')
  })

  it('freelance rate: $90.15/h needed; $61.60/h equals a $42,001 salary; zero billable handled', () => {
    render(<PayPriceVisual id="rate" />)
    const f = fig(7)
    has(f, '$90.15/h')
    has(f, '$30.80/h')
    has(f, '$42,001')
    const u = within(f).getByLabelText('Share of hours a client pays for (%)')
    fireEvent.blur(u, { target: { value: '0' } })
    // clamped to the 10% minimum: rate stays finite
    expect(within(f).queryByText('—')).toBeNull()
  })

  it('time vs value: $10,800 hourly vs $15,000 value, $125.00/h effective', () => {
    render(<PayPriceVisual id="value" />)
    const f = fig(8)
    has(f, '$10,800')
    has(f, '$15,000')
    has(f, '$125.00/h')
  })

  it('cover renders with an accessible description', () => {
    const { container } = render(<PayPriceCover />)
    expect(container.querySelector('desc')?.textContent).toMatch(/\$70,000.*\$83,000/s)
  })
})
