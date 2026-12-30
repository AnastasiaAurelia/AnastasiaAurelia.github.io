import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC10Visual from '../uc10'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined|\[object/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const has = (c: HTMLElement, ...parts: string[]) => {
  for (const t of parts) expect(c.textContent).toContain(t)
}
const IDS = ['f7-1', 'f7-2', 'i7-1', 'f7-3', 'f8-1', 'f8-2', 'f8-3', 'i8-1', 'f8-4', 'i8-2', 'f8-5', 'f9-1', 'f9-2', 'i9-1', 'f9-3', 'f9-4', 'f9-5', 'i9-2']

describe('UC10 ch07–09 render', () => {
  for (const id of IDS) {
    it(id, () => {
      const { container } = render(<UC10Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"]').length).toBeGreaterThan(0)
      noBad(container)
    })
  }
})

describe('UC10 ch07 interactive', () => {
  it('i7-1 defaults, trapezoid toggle, shift, negative stock, reset', () => {
    const { container } = render(<UC10Visual id="i7-1" />)
    has(container, '100.0', '200.0', '212.5 at t = 17.5', '25.0 at t = 5.0', '+30 at t = 10', '−30 at t = 0', 't = 5.0 and 17.5')
    fireEvent.click(screen.getByRole('checkbox', { name: /trapezoid/ }))
    has(container, 'trapezoid', 'difference')
    fireEvent.click(screen.getByRole('checkbox', { name: /shift both flows/ }))
    setField(/Shift g/, '20')
    has(container, '212.5 at t = 17.5')
    setField(/Inflow at t = 0/, '0')
    setField(/Inflow at t = 10/, '0')
    setField(/Inflow at t = 20/, '0')
    setField(/Starting stock/, '0')
    has(container, 'Stock below zero')
    noBad(container)
    click(/Reset/)
    has(container, '212.5 at t = 17.5')
    expect(container.textContent).not.toContain('Stock below zero')
  })
})

describe('UC10 ch08 interactives', () => {
  it('i8-1 defaults, big dt, divergence, equilibrium, reset', () => {
    const { container } = render(<UC10Visual id="i8-1" />)
    has(container, '187.5 ppm', '0.520 years', '6.2 months', '2.25 years', '533.5 ppm', '492.7 ppm', 'at t = 1.000', '0.167', '0.833', 'monotone')
    fireEvent.change(screen.getByRole('combobox', { name: /Time step/ }), { target: { value: '1' } })
    has(container, 'overshoots, damped oscillation', 'Euler gives a negative defect rate at t = 1.000')
    setField(/Average time to eliminate/, '0.1')
    has(container, 'Euler diverged')
    noBad(container)
    click(/Reset/)
    setField(/Defect introduction rate/, '240')
    setField(/Initial defect rate/, '180')
    has(container, 'Starts in equilibrium')
    noBad(container)
  })
  it('i8-2 defaults, presets, q = 0.2, edge messages', () => {
    const { container } = render(<UC10Visual id="i8-2" />)
    has(container, '14.43 hours', '90.00 °F', '1.386', '20.00 hours (2.00 half-lives)', '80.00 °F', '85.00 °F')
    click(/Recitation winter case/)
    has(container, '10.00 hours (1.00 half-lives)')
    setField(/Internal heat gain/, '0.2')
    has(container, '32.89 °F', '11.17 hours')
    setField(/Target temperature/, '20')
    has(container, 'never reaches this temperature')
    click(/Recitation summer case/)
    setField(/Initial room temperature/, '90')
    has(container, 'already at equilibrium')
    noBad(container)
  })
})

describe('UC10 ch09 interactives', () => {
  it('i9-1 defaults, n = 1, step mode, reset', () => {
    const { container } = render(<UC10Visual id="i9-1" />)
    has(container, '3.27 years', '6.67 years', '157.9 units/year', '144.6 units/year', '55.4 %')
    setField(/Order n/, '1')
    has(container, 'peak at t = 0 (no rise)', '150.0 units/year', '63.2 %')
    click(/^Step$/)
    has(container, 'no peak: monotone rise', 'Final stock')
    noBad(container)
    click(/Reset/)
    has(container, '157.9 units/year')
  })
  it('i9-2 defaults, supply line, floor, no disturbance', () => {
    const { container } = render(<UC10Visual id="i9-2" />)
    has(container, '0.50', '378.1 at t = 2.42', '403.6 at t = 9.67', '14.5 weeks')
    fireEvent.click(screen.getByRole('checkbox', { name: /count supply line/ }))
    has(container, 'roots real: −1/AT, −1/D', '385.3 at t = 2.00', 'no overshoot', '(not applicable)')
    setField(/Shipments after the step/, '80')
    setField(/Adjustment time AT/, '0.5')
    setField(/Delivery delay D/, '6')
    has(container, 'order floor active')
    click(/Reset/)
    setField(/Shipments after the step/, '100')
    has(container, 'No disturbance: inventory stays at 400')
    noBad(container)
  })
})
