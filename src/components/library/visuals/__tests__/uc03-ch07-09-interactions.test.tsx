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
const has = (c: HTMLElement, ...parts: string[]) => {
  for (const t of parts) expect(c.textContent).toContain(t)
}

describe('UC03 ch07–09 — every id renders real numbers', () => {
  for (const id of VISUAL_IDS.filter((v) => /^[fi][789]-/.test(v))) {
    it(`${id} renders`, () => {
      const { container } = render(<UC03Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelector('svg[role="img"]')).not.toBeNull()
      noBad(container)
    })
  }
  it('has the 16 ids of chapters 7–9', () => {
    expect(VISUAL_IDS.filter((v) => /^[fi][789]-/.test(v)).length).toBe(16)
  })
})

describe('UC03 ch07 — i7-1', () => {
  it('defaults for each model, the all-zero Poisson state, Gamma failures line, reset', () => {
    const { container } = render(<UC03Visual id="i7-1" />)
    has(container, '0.006667', '0.000754', '0.11', 'Uniform [0, θ]')
    click(/^Poisson$/)
    has(container, '0.0400', '0.0464', '1.16', 'samples with estimate 0:')
    setField(/Rate λ/, '0.2')
    setField(/Sample size n/, '5')
    has(container, 'all counts were 0', 'samples with estimate 0:')
    noBad(container)
    click(/^Gamma$/)
    has(container, '0.2400', '0.1623', '0.68', 'failed:', 'Newton did not converge:')
    noBad(container)
    setField(/Shape α/, '0.5')
    setField(/Sample size n/, '5')
    noBad(container)
    click(/Resample/)
    noBad(container)
    click(/Reset/)
    click(/Uniform/)
    has(container, '0.006667', '0.000754')
    setField(/Sample size n/, '1000')
    noBad(container)
  })
})

describe('UC03 ch08 — interactives', () => {
  it('i8-1 defaults, two-sided, truth inside H0, mu = mu0, reset', () => {
    const { container } = render(<UC03Visual id="i8-1" />)
    has(container, '100.32', '0.0500', '0.5665', '0.4335')
    click(/Two-sided/)
    has(container, '99.71', '107.29', '0.4414')
    click(/One-sided left/)
    setField(/True mean/, '105')
    has(container, 'False-alarm probability', 'μ lies in H₀', 'not applicable')
    noBad(container)
    click(/Two-sided/)
    setField(/True mean/, '103.5')
    has(container, 'μ = μ₀: the rejection probability equals the level')
    setField(/Sample size/, '0')
    has(container, '1') // clamped to n = 1
    setField(/Level/, '0.5')
    noBad(container)
    click(/Reset/)
    has(container, '100.32', '0.5665')
  })
  it('i8-2 defaults, the alternative, Monte Carlo error, reset', () => {
    const { container } = render(<UC03Visual id="i8-2" />)
    has(container, '0.0500', 'Monte Carlo error about 0.007', 'R = 1000')
    setField(/True mean/, '0.5')
    has(container, '0.7054')
    setField(/Number of data sets/, '5000')
    has(container, 'R = 5000')
    click(/Re-draw/)
    noBad(container)
    click(/Reset/)
    has(container, 'R = 1000', '0.0500')
  })
})

describe('UC03 ch09 — interactives', () => {
  it('i9-1 defaults, Cauchy and off-range cut-offs, level toggle, reset', () => {
    const { container } = render(<UC03Visual id="i9-1" />)
    has(container, '2.365', '1.960', '0.091', '1.82', '1.400')
    setField(/Degrees of freedom/, '1')
    has(container, 'infinite (d ≤ 2)', 'Cauchy distribution', '12.706', 'outside the plotted range')
    noBad(container)
    click(/^0\.01$/)
    has(container, '63.657')
    setField(/Degrees of freedom/, '2')
    has(container, 'infinite (d ≤ 2)')
    setField(/Degrees of freedom/, '100')
    has(container, '1.020')
    noBad(container)
    click(/Reset/)
    has(container, '2.365', '0.091', '1.400')
    click(/^0\.01$/)
    setField(/Degrees of freedom/, '7')
    has(container, '3.499', '2.576', '0.037')
    click(/^0\.10$/)
    has(container, '1.895', '1.645', '0.144')
  })
  it('i9-2 defaults, large drop, boundary k = 0, k clamps to n, reset', () => {
    const { container } = render(<UC03Visual id="i9-2" />)
    has(container, '0.640', '3.973', '4.253', '3.920', '0.046', '0.039', '0.048', '1.07', 'p = 0.046 · reject')
    setField(/Number of heads/, '45')
    has(container, '88.889', '36.806', '< 0.001')
    setField(/Number of heads/, '0')
    has(container, 'not defined', 'I(p̂) is infinite', '69.315', 'p < 0.001')
    // the spec's own wording contains "undefined" for T_W; nothing else may be non-finite
    expect(container.textContent).not.toMatch(/NaN|Infinity/)
    setField(/Number of heads/, '50')
    setField(/Number of tosses/, '10')
    has(container, '1.000')
    expect(container.textContent).not.toMatch(/NaN|Infinity/)
    setField(/Null value/, '0.95')
    expect(container.textContent).not.toMatch(/NaN|Infinity/)
    click(/Reset/)
    has(container, '0.640', '3.973')
  })
})
