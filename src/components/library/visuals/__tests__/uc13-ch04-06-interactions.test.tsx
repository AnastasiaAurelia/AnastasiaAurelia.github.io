import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC13Visual from '../uc13'
import { VISUAL_IDS } from '../uc13-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

const IDS = ['f4-1', 'f4-2', 'i4-1', 'f4-3', 'i4-2', 'f5-1', 'f5-2', 'i5-1', 'f5-3', 'f5-4', 'f5-5', 'i5-2', 'f6-1', 'f6-2', 'f6-3', 'i6-1', 'f6-4']

describe('UC13 ch4–6 — every id is registered and renders real numbers', () => {
  it('ids are in VISUAL_IDS', () => {
    for (const id of IDS) expect(VISUAL_IDS as readonly string[]).toContain(id)
  })
  for (const id of IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC13Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      noBad(container)
    })
  }
})

describe('UC13 ch4 interactives', () => {
  it('i4-1 defaults, no debt, uncovered interest, reset', () => {
    const { container } = render(<UC13Visual id="i4-1" />)
    for (const t of ['33.80', '29.59', '70.41', '2.92', '5.88x', 'A, 6.8%', '83%']) expect(container.textContent).toContain(t)
    setField(/Debt D/, '0')
    expect(container.textContent).toContain('No debt: nothing to compare')
    noBad(container)
    setField(/Debt D/, '3000')
    setField(/EBIT/, '100')
    expect(container.textContent).toContain('EBIT does not cover interest')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('5.88x')
  })
  it('i4-2 defaults, sigma 200 zero capacity, sigma 0', () => {
    const { container } = render(<UC13Visual id="i4-2" />)
    for (const t of ['−2.326', '167.4', '2,391', '2.39x', '908.6', '171.9']) expect(container.textContent).toContain(t)
    setField(/Standard deviation/, '200')
    expect(container.textContent).toContain('Debt capacity: 0.')
    noBad(container)
    setField(/Standard deviation/, '0')
    expect(container.textContent).toContain('No volatility')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('2,391')
  })
})

describe('UC13 ch5 interactives', () => {
  it('i5-1 pooling by default, separating at I = 18, no NPV, bad ordering', () => {
    const { container } = render(<UC13Visual id="i5-1" />)
    expect(container.textContent).toContain('Pooling: both types issue')
    for (const t of ['100.0', '120.0', '10.00%', '14.12']) expect(container.textContent).toContain(t)
    setField(/Outlay I/, '18')
    expect(container.textContent).toContain('Underinvestment')
    expect(container.textContent).toContain('70.0')
    expect(container.textContent).toContain('−30.0%')
    noBad(container)
    setField(/Outlay I/, '25')
    expect(container.textContent).toContain('NPV is not positive')
    noBad(container)
    setField(/Bad-state value/, '150')
    setField(/Good-state value/, '100')
    expect(container.textContent).toContain('Good state must exceed bad state')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('Pooling')
  })
  it('i5-2 defaults, loyal manager, clamping, full debt', () => {
    const { container } = render(<UC13Visual id="i5-2" />)
    for (const t of ['200.0', '160.0', '2.00x']) expect(container.textContent).toContain(t)
    setField(/Debt D/, '200')
    expect(container.textContent).toContain('no cushion')
    noBad(container)
    setField(/Free cash flow/, '10')
    expect(container.textContent).toContain('Debt reduced to the largest safe level')
    noBad(container)
    setField(/Waste share/, '0')
    expect(container.textContent).toContain('Loyal manager')
    click(/Reset/)
    expect(container.textContent).toContain('160.0')
  })
})

describe('UC13 ch6 interactive', () => {
  it('i6-1 Ironvale defaults and Brightwater preset', () => {
    const { container } = render(<UC13Visual id="i6-1" />)
    for (const t of ['Trade-off in charge (equity needed)', '300.0', '50.0', '350.0', '392.5', '42.5', '3.375', '40.72', '40.38', '41.63', '36.63']) expect(container.textContent).toContain(t)
    click('Brightwater')
    for (const t of ['1,200.0', '200.0', '1,600.0', '1,400.0', '15.000']) expect(container.textContent).toContain(t)
    noBad(container)
  })
  it('i6-1 edge cases: c = 0, m = 0, minimum theta, surplus', () => {
    const { container } = render(<UC13Visual id="i6-1" />)
    setField(/Extra cost per dollar of new equity/, '0')
    expect(container.textContent).toContain('Pure trade-off')
    noBad(container)
    click(/Reset/)
    setField(/Tax rate t/, '0')
    expect(container.textContent).toContain('No benefit from debt')
    noBad(container)
    click(/Reset/)
    setField(/Distress curvature/, '0.0001')
    noBad(container)
    setField(/Funding need F/, '-300')
    setField(/Opening debt/, '0')
    expect(container.textContent).toContain('Surplus exceeds opening debt')
    noBad(container)
  })
})
