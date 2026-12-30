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
const IDS = VISUAL_IDS.filter((id) => /^[fi]13-/.test(id))

describe('UC10 ch13 render', () => {
  it('lists 5 ids', () => expect(IDS.length).toBe(5))
  for (const id of IDS) {
    it(id, () => {
      const { container } = render(<UC10Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"]').length).toBeGreaterThan(0)
      noBad(container)
    })
  }
  it('f13-1 has eight panels, each tagged as a sketch', () => {
    const { container } = render(<UC10Visual id="f13-1" />)
    expect(container.querySelectorAll('svg[role="img"]').length).toBe(8)
    expect(container.textContent?.match(/sketch, not data/g)?.length).toBe(8)
  })
  it('f13-3 shows the plateaus and the values at one year', () => {
    const { container } = render(<UC10Visual id="f13-3" />)
    has(container, '0.90', '0.83', '0.74', '0.9105', '0.8466', '0.7600', 'adequate staffing (95 percent)')
  })
  it('f13-2 lists the negative-link counts', () => {
    const { container } = render(<UC10Visual id="f13-2" />)
    const rows = [...container.querySelectorAll('tbody tr')].map((r) => r.textContent)
    expect(rows).toEqual(['R0even: reinforcing', 'R0even: reinforcing', 'R2even: reinforcing', 'B1odd: balancing', 'B3odd: balancing', 'B1odd: balancing'].map((s, i) => `${['R1', 'R2', 'R3', 'B1', 'B2', 'B3'][i]}${s.slice(1)}`))
  })
})

describe('UC10 ch13 i13-1', () => {
  it('default readouts', () => {
    const { container } = render(<UC10Visual id="i13-1" />)
    has(container, '0.7426', '40.8', '53.9 hours', '0.371 years', '0.7600', '0.8829', '0.7973', '2.00', '4.00', '0.4293 years = 1.72 quarters', '11.1 percent')
    noBad(container)
  })
  it('Set T to optimum holds the ratio at 1.0000; reset restores', () => {
    const { container } = render(<UC10Visual id="i13-1" />)
    click(/Set T to optimum/)
    has(container, '1.0000')
    expect(container.textContent).not.toContain('Overstaffed')
    click(/Reset/)
    has(container, '0.7426')
  })
  it('no growth and overstaffing show worded states', () => {
    const { container } = render(<UC10Visual id="i13-1" />)
    setField(/Fleet growth G/, '0')
    has(container, 'No growth: no shortfall')
    has(container, '0.5000 years = 2.00 quarters')
    noBad(container)
    click(/Reset/)
    setField(/Hire-ahead time T/, '1')
    has(container, 'Overstaffed by')
    has(container, '40.0 hours')
    noBad(container)
  })
  it('λτP = 1 stays finite', () => {
    const { container } = render(<UC10Visual id="i13-1" />)
    setField(/Perception time/, '0.5')
    noBad(container)
  })
  it('extreme settings never print NaN', () => {
    const { container } = render(<UC10Visual id="i13-1" />)
    setField(/Fleet growth G/, '200')
    setField(/Hiring delay/, '2')
    noBad(container)
    setField(/Fleet growth G/, '5')
    click(/Set T to optimum/)
    has(container, 'longer than the 1.5 years')
    noBad(container)
  })
})
