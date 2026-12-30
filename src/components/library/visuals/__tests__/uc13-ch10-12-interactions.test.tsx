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

const IDS = ['f10-1', 'f10-2', 'i10-1', 'f10-3', 'f10-4', 'i10-2', 'f11-1', 'i11-1', 'f11-2', 'f11-3', 'i11-2', 'f11-4', 'f12-1', 'f12-2', 'i12-1', 'f12-3', 'i12-2', 'f12-4']

describe('UC13 ch10–12 — every id is registered and renders real numbers', () => {
  it('ids are in VISUAL_IDS', () => {
    for (const id of IDS) expect(VISUAL_IDS as readonly string[]).toContain(id)
  })
  for (const id of IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC13Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelector('svg, table')).not.toBeNull()
      noBad(container)
    })
  }
})

describe('UC13 ch10 interactives', () => {
  it('i10-1 default readouts, no-debt case, reset', () => {
    const { container } = render(<UC13Visual id="i10-1" />)
    for (const t of ['9.26%', '3,999.43', '178.59', '3,988.28', '+11.15', '+299.43', '+288.28', '37.6%']) expect(container.textContent).toContain(t)
    setField(/Initial loan D0/, '0')
    expect(container.textContent).toContain('no debt tax shield')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('3,988.28')
  })
  it('i10-2 defaults, draft preset', () => {
    const { container } = render(<UC13Visual id="i10-2" />)
    for (const t of ['+2,217.73', '15.30%', '4.62 years', '2,167.5']) expect(container.textContent).toContain(t)
    click(/Analyst's draft/)
    for (const t of ['−1,006.56', '5.91 years']) expect(container.textContent).toContain(t)
    noBad(container)
    click(/Corrected/)
    expect(container.textContent).toContain('+2,217.73')
  })
})

describe('UC13 ch11 interactives', () => {
  it('i11-1 defaults and CAPM status', () => {
    const { container } = render(<UC13Visual id="i11-1" />)
    for (const t of ['5.77', '7.14', '4.33', '38.7%', 'Consistent with CAPM']) expect(container.textContent).toContain(t)
    setField(/p, probability of up move/, '0.5')
    expect(container.textContent).toContain('Inconsistent')
    expect(container.textContent).toContain('5.77')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('Consistent with CAPM')
  })
  it('i11-2 defaults', () => {
    const { container } = render(<UC13Visual id="i11-2" />)
    for (const t of ['325.3', '0.786', '0.693', '−0.001 and −0.693', '0.500 and 0.244', '48.5', '18.9%', '−69.5', 'Out of the money (A < 1)']) expect(container.textContent).toContain(t)
    noBad(container)
  })
})

describe('UC13 ch12 interactives', () => {
  it('i12-1 defaults, presets and the g ≥ k warning', () => {
    const { container } = render(<UC13Visual id="i12-1" />)
    for (const t of ['173.81', '94.34', '117.05', '87.05', '148.75', '15.11% and 11.50%', 'Growth adds value']) expect(container.textContent).toContain(t)
    click(/Scenario 4/)
    for (const t of ['46.91', '18.17', 'Growth destroys value']) expect(container.textContent).toContain(t)
    click(/Scenario 3/)
    expect(container.textContent).toContain('Growth is neutral')
    setField(/Growth g/, '12')
    setField(/Cost of capital k/, '8')
    expect(container.textContent).toContain('Growth must be below the cost of capital')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('87.05')
  })
  it('i12-2 defaults and scenario a', () => {
    const { container } = render(<UC13Visual id="i12-2" />)
    for (const t of ['21.32', '93.20', '114.52', '94.52', '$47.26', '+136.3%', '19.5% against threshold 9.91%', 'Growth adds value', 'about $1.05']) expect(container.textContent).toContain(t)
    click(/a\. No improvement/)
    for (const t of ['$4.16', '9.0% against threshold 9.91%', 'Growth destroys value']) expect(container.textContent).toContain(t)
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('$47.26')
  })
})
