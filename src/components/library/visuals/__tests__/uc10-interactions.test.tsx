import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC10Visual from '../uc10'
import { VISUAL_IDS } from '../uc10-ids'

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

describe('UC10 every figure renders without leaked values', () => {
  for (const id of VISUAL_IDS) {
    it(id, () => {
      const { container } = render(<UC10Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"]').length).toBeGreaterThan(0)
      noBad(container)
    })
  }
  it('unknown ids render nothing', () => {
    const { container } = render(<UC10Visual id="f99-1" />)
    expect(container.textContent).toBe('')
  })
})

describe('UC10 ch01 interactives', () => {
  it('i1-1 defaults, d = 0, d = 2, real roots, divergence, reset', () => {
    const { container } = render(<UC10Visual id="i1-1" />)
    has(container, '2.50 (25 percent of E0)', 'step 9', '8.00 steps', '0.707')
    setField(/Delay d/, '0')
    has(container, 'No delay: no oscillation')
    setField(/Delay d/, '2')
    has(container, 'Period formula not derived in this chapter')
    setField(/Delay d/, '1')
    setField(/Gain k/, '0.2')
    has(container, 'No oscillation (real roots)')
    setField(/Gain k/, '2.5')
    setField(/Initial gap/, '20')
    has(container, 'Diverging: gap exceeds 1000 at step')
    noBad(container)
    click(/Reset/)
    has(container, '2.50 (25 percent of E0)', '8.00 steps')
  })
  it('i1-1 k = 1, d = 1: period 6, factor 1', () => {
    const { container } = render(<UC10Visual id="i1-1" />)
    setField(/Gain k/, '1')
    has(container, '6.00 steps', '1.000')
  })
  it('i1-2 defaults, idle, already at A goal, reset', () => {
    const { container } = render(<UC10Visual id="i1-2" />)
    has(container, '35.0', '4.00 per year', '0.173 years', '45.0', '−45.0', '25 percent')
    setField(/A's strength/, '0')
    setField(/B's strength/, '0')
    has(container, 'No one is pushing: x stays at x0')
    noBad(container)
    click(/Reset/)
    setField(/Goal of A/, '20')
    has(container, "n/a (already at A's goal)")
    noBad(container)
  })
})

describe('UC10 ch02 interactives', () => {
  it('i2-1 defaults', () => {
    const { container } = render(<UC10Visual id="i2-1" />)
    has(container, '349.998', '0.002', '350.000', '39.59 days', '13.12 people/day', '39.03 days', '0.150 per day', '0.04')
    expect(container.textContent).not.toContain('population not conserved')
    noBad(container)
  })
  it('i2-1 no seed, overshoot, warning, not conserved, RK4, reset', () => {
    const { container } = render(<UC10Visual id="i2-1" />)
    setField(/Initial infected/, '0')
    has(container, 'No epidemic: nothing to multiply (infection rate stays 0)')
    noBad(container)
    click(/Reset/)
    fireEvent.change(screen.getByRole('combobox', { name: /Time step/ }), { target: { value: '10' } })
    has(container, 'Euler overshoot: S < 0 at day', '350.78'.slice(0, 3))
    click('RK4')
    expect(container.textContent).not.toContain('Euler overshoot')
    click(/Reset/)
    setField(/Contact frequency/, '5')
    setField(/Infectivity f/, '0.5')
    fireEvent.change(screen.getByRole('combobox', { name: /Time step/ }), { target: { value: '1' } })
    has(container, 'Warning: time step too large compared with 1/β')
    click(/Reset/)
    setField(/Initial infected/, '10')
    fireEvent.click(screen.getByRole('checkbox', { name: /correct initial susceptible/ }))
    has(container, 'population not conserved: check initial values')
    noBad(container)
    click(/Reset/)
    has(container, '349.998')
  })
})

describe('UC10 ch03 interactives', () => {
  it('i3-1 defaults, no epidemic, not converged, reset', () => {
    const { container } = render(<UC10Visual id="i3-1" />)
    has(container, '0.17713', '62.0', '82.3 percent', '60.2', '15')
    setField(/Iteration count/, '5')
    has(container, 'not converged after 5 steps')
    click(/Reset/)
    setField(/Basic reproduction/, '1')
    has(container, 'R0 × s0 is at most 1: no epidemic', 'only the initial infected')
    noBad(container)
    click(/Reset/)
    has(container, '0.17713')
  })
  it('i3-2 defaults, SI, no seed, R0 <= 1, out-of-range message, reset', () => {
    const { container } = render(<UC10Visual id="i3-2" />)
    has(container, '0.1500 per day', '2.10', '0.0786 per day', '60.2', 'on day 74.1', '287.7', '62.3', '350.000')
    fireEvent.click(screen.getByRole('checkbox', { name: /No recovery/ }))
    has(container, 'infinite')
    fireEvent.click(screen.getByRole('checkbox', { name: /No recovery/ }))
    setField(/Duration of infectivity/, '6')
    has(container, 'R0 is at most 1: no epidemic, infected falls from the start')
    click(/Reset/)
    setField(/Initial infected/, '0')
    has(container, 'No seed (or no transmission): nothing happens')
    click(/Reset/)
    setField(/Infectivity f/, '2')
    has(container, 'outside the allowed range')
    noBad(container)
    click(/Reset/)
    has(container, '2.10')
  })
})
