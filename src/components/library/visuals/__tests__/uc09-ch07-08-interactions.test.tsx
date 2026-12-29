import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC09Visual from '../uc09'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const has = (c: HTMLElement, ...parts: string[]) => {
  for (const t of parts) expect(c.textContent).toContain(t)
}

describe('UC09 ch07 figures and interactives', () => {
  it.each(['f7-1', 'f7-2', 'f7-3', 'f7-4'])('%s renders', (id) => {
    const { container } = render(<UC09Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    noBad(container)
  })
  it('f7-3 shows idle aluminum and shadow prices', () => {
    const { container } = render(<UC09Visual id="f7-3" />)
    has(container, 'idle 122.58', '315.16', '30.97')
  })
  it('i7-1 defaults, check value C = 140, alternative optima, reset', () => {
    const { container } = render(<UC09Visual id="i7-1" />)
    has(container, '(45.00, 10.00)', '1710.00', '12.00', '6.00', 'not binding')
    setField(/Clay availability/, '140')
    has(container, '(45.00, 12.50)', '1800.00', '18.00')
    click(/Reset/)
    setField(/Profit per bowl/, '60')
    has(container, 'Alternative optima: every point on this edge earns the same', '(one of several optimal plans)', 'not unique', '2100.00')
    noBad(container)
    setField(/Clay availability/, '500')
    has(container, 'Value out of range; using nearest allowed value')
    noBad(container)
    click(/Reset/)
    has(container, '1710.00')
  })
  it('i7-2 defaults, breakpoint, scarcity text, reset', () => {
    const { container } = render(<UC09Visual id="i7-2" />)
    has(container, '$150,838.71', '315.16', '[219.05, 711.11]', '122.58', '0.00')
    setField(/Copper availability/, '150')
    has(container, 'breakpoint: the shadow price changes here', 'left 470.00')
    setField(/Copper availability/, '0')
    has(container, 'no copper: nothing can be made')
    setField(/Copper availability/, '800')
    has(container, 'copper is no longer scarce: magnesium limits the plan', '$248,888.89')
    noBad(container)
    click(/Reset/)
    has(container, '$150,838.71')
  })
})

describe('UC09 ch08 figures and interactives', () => {
  it.each(['f8-1', 'f8-2', 'f8-3'])('%s renders', (id) => {
    const { container } = render(<UC09Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    noBad(container)
  })
  it('f8-2 lists seven nodes with the stated bounds', () => {
    const { container } = render(<UC09Visual id="f8-2" />)
    has(container, '21.857', '21.8', '21.667', 'pruned: floor of bound 21 does not beat 21', 'infeasible: cost 16 exceeds 14', '(1, 5/7, 1, 0)', '(1, 1, 0, 2/3)')
    expect(container.querySelectorAll('ol > li').length).toBe(7)
  })
  it('i8-1 defaults, check values, infeasible, reset', () => {
    const { container } = render(<UC09Visual id="i8-1" />)
    has(container, '322 of 15,504', '2.1 percent', '{2, 10, 13, 17, 18}', '{5, 10, 13, 18, 19}', '119.0', '3.0', '116')
    setField(/Average rebounds needed/, '9')
    has(container, '36 of 15,504', '99', '{5, 10, 12, 16, 19}')
    click(/Reset/)
    setField(/Average assists needed/, '6')
    has(container, '121 of 15,504', '114', '{3, 10, 11, 13, 18}')
    click(/Reset/)
    fireEvent.click(screen.getByRole('checkbox', { name: /12 and 18/ }))
    fireEvent.click(screen.getByRole('checkbox', { name: /17 only with 2/ }))
    has(container, '430 of 15,504', '128', '{5, 10, 12, 17, 18}')
    click(/Reset/)
    setField(/Average rebounds needed/, '12')
    setField(/Average height needed/, '86')
    has(container, 'No team satisfies all requirements. Relax one of the controls.', 'no feasible fractional plan')
    noBad(container)
    click(/Reset/)
    has(container, '322 of 15,504')
  })
})
