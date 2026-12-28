import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC03Visual from '../uc03'
import { VISUAL_IDS } from '../uc03-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC03 ch01–03 — every id renders real numbers', () => {
  for (const id of VISUAL_IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC03Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      noBad(container)
    })
  }
})

describe('UC03 ch01 — interactives', () => {
  it('i1-1 defaults, n = 2, tiny probability, reset', () => {
    const { container } = render(<UC03Visual id="i1-1" />)
    for (const t of ['0.0440', '0.7287', '0.600']) expect(container.textContent).toContain(t)
    setField(/Couples per study/, '10')
    expect(container.textContent).toContain('0.2508')
    setField(/Couples per study/, '2')
    expect(container.textContent).toContain('only three values')
    noBad(container)
    setField(/Couples per study/, '1000')
    setField(/True probability/, '0.95')
    noBad(container)
    click(/Draw new studies/)
    click(/Reset/)
    expect(container.textContent).toContain('0.7287')
  })
  it('i1-2 defaults and the n = 2 infinite-variance state', () => {
    const { container } = render(<UC03Visual id="i1-2" />)
    for (const t of ['0.5714', '0.2333', '14.3 %']) expect(container.textContent).toContain(t)
    setField(/Sample size/, '2')
    expect(container.textContent).toContain('variance infinite')
    noBad(container)
    click(/Draw new samples/)
    click(/Reset/)
    expect(container.textContent).toContain('0.2333')
  })
})

describe('UC03 ch02 — interactives', () => {
  it('i2-1 defaults, vacuous bounds, N clamps n', () => {
    const { container } = render(<UC03Visual id="i2-1" />)
    for (const t of ['0.0510', '0.2500', '0.2707', '0.0455']) expect(container.textContent).toContain(t)
    setField(/Inspection time/, '50')
    expect(container.textContent).toContain('(> 1: no information)')
    noBad(container)
    setField(/Inspection time/, '2000')
    setField(/Horizon N/, '500')
    expect((screen.getByRole('textbox', { name: /Inspection time/ }) as HTMLInputElement).value).toBe('500')
    setField(/Number of paths/, '1')
    noBad(container)
    click(/New paths/)
    click(/Reset/)
    expect(container.textContent).toContain('0.0510')
  })
  it('i2-2 defaults, exponential, warning', () => {
    const { container } = render(<UC03Visual id="i2-2" />)
    expect(container.textContent).toContain('0.0888')
    expect(container.textContent).toContain('0.9298')
    fireEvent.click(screen.getByRole('button', { name: /Exponential/ }))
    expect(container.textContent).toContain('0.0243')
    expect(container.textContent).toContain('0.9519')
    fireEvent.click(screen.getByRole('button', { name: /Bernoulli/ }))
    setField(/Success probability/, '0.01')
    setField(/Sample size/, '10')
    expect(container.textContent).toContain('Gaussian approximation is not meaningful')
    setField(/Sample size/, '1')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('0.0888')
  })
})

describe('UC03 ch03 — interactives', () => {
  it('i3-1 defaults, mu = 0 note, twin outside', () => {
    const { container } = render(<UC03Visual id="i3-1" />)
    for (const t of ['0.500', '0.6915', '(3.00, 6.00)']) expect(container.textContent).toContain(t)
    setField(/Mean μ/, '4')
    expect(container.textContent).toContain('twin point outside the plotted range; the law is unchanged')
    setField(/Mean μ/, '0')
    expect(container.textContent).toContain('every σ gives the same law (fair coin)')
    expect(container.textContent).toContain('0.5000')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('0.6915')
  })
  it('i3-2 defaults and n = 1 note', () => {
    const { container } = render(<UC03Visual id="i3-2" />)
    for (const t of ['−0.0909', '0.0069', '0.0152', '0.0083', '0.0333']) expect(container.textContent).toContain(t)
    setField(/Sample size/, '1')
    expect(container.textContent).toContain('n = 1: M̃ and T coincide')
    noBad(container)
    setField(/Sample size/, '200')
    setField(/Replications/, '5000')
    noBad(container)
    click(/Draw again/)
    click(/Reset/)
    expect(container.textContent).toContain('0.0152')
  })
})
