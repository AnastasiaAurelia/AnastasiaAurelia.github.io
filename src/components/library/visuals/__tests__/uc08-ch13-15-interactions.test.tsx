import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC08Visual from '../uc08'
import { VISUAL_IDS } from '../uc08-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC08 chapters 13–15: every static figure and interactive renders', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi]1[345]-/.test(id))
  it('has 18 ids for chapters 13–15', () => expect(ids).toHaveLength(18))
  for (const id of ids) {
    it(`${id} renders a figure with an accessible svg and no NaN`, () => {
      const { container } = render(<UC08Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"], div[role="img"]').length).toBeGreaterThan(0)
      noBad(container)
    })
  }
})

describe('UC08 i13-1 ℓ1 versus ℓ2 minimiser', () => {
  it('default readouts', () => {
    const { container } = render(<UC08Visual id="i13-1" />)
    const t = container.textContent!
    expect(t).toContain('ℓ1 minimiser x⁽¹⁾ = (0.00, 1.00), cardinality 1')
    expect(t).toContain('x⁽²⁾ = b·a/(aᵀa) = (0.40, 0.80), cardinality 2')
    expect(t).toContain('‖x⁽²⁾‖₂ = |b|/‖a‖₂ = 0.894')
    expect(t).toContain('sparse: one coordinate is zero')
    noBad(container)
  })
  it('a₁ = a₂ gives the tie message; a = 0 with b ≠ 0 says the line is empty', () => {
    const { container } = render(<UC08Visual id="i13-1" />)
    setField('a₁', '2')
    expect(container.textContent).toContain('Tie: the ℓ1 minimiser is a segment; both endpoints are sparse')
    setField('a₁', '0')
    setField('a₂', '0')
    expect(container.textContent).toContain('No solution: the line is empty')
    setField('b', '0')
    expect(container.textContent).toContain('Every point satisfies the equation')
    noBad(container)
  })
  it('b = 0 gives the origin; a tiny |a_j| flags the clipped window; reset restores the defaults', () => {
    const { container } = render(<UC08Visual id="i13-1" />)
    setField('b', '0')
    expect(container.textContent).toContain('both minimisers are the origin')
    click(/Reset to defaults/)
    expect(container.textContent).toContain('(0.40, 0.80)')
    setField('a₂', '0.5')
    setField('a₁', '0.3')
    expect(container.textContent).toContain('outside the window')
    noBad(container)
  })
})

describe('UC08 i13-2 soft-thresholding path', () => {
  it('default γ = 1 readouts', () => {
    const { container } = render(<UC08Visual id="i13-2" />)
    const t = container.textContent!
    expect(t).toContain('x̂ = (2.00, −0.50, 0.00, 1.20) · card(x̂) = 3')
    expect(t).toContain('J(γ) = ½‖x̂ − c‖² + γ‖x̂‖₁ = 1.58 + 3.70 = 5.28')
    expect(t).toContain('‖x̂ − c‖² = 3.16 · ‖x̃ − c‖² = 0.16')
    expect(t).toContain('smallest γ for k = 2: 1.50')
    noBad(container)
  })
  it('the k button sets γ = 1.5 (boundary note); γ = 3 removes everything', () => {
    const { container } = render(<UC08Visual id="i13-2" />)
    click(/Set γ to the smallest value meeting k/)
    expect(container.textContent).toContain('x̂ = (1.50, 0.00, 0.00, 0.70) · card(x̂) = 2')
    expect(container.textContent).toContain('exactly at the threshold')
    setField('γ', '3')
    expect(container.textContent).toContain('all entries removed')
    expect(container.textContent).toContain('= 16.25')
    setField('γ', '0')
    expect(container.textContent).toContain('J(γ) = ½‖x̂ − c‖² + γ‖x̂‖₁ = 0.00 + 0.00 = 0.00')
    noBad(container)
  })
  it('the polished toggle works and reset restores γ = 1', () => {
    const { container } = render(<UC08Visual id="i13-2" />)
    click(/show polished/)
    expect(screen.getByRole('button', { name: /show polished/ }).getAttribute('aria-pressed')).toBe('false')
    setField('γ', '2')
    click(/Reset to defaults/)
    expect(container.textContent).toContain('card(x̂) = 3')
  })
})

describe('UC08 f13-3 total variation', () => {
  it('prints jump counts and RMS errors, and flags the over-smoothed TV panel', () => {
    const { container } = render(<UC08Visual id="f13-3" />)
    const t = container.textContent!
    expect(t).toContain('RMS 0.147')
    expect(t).toContain('RMS 0.080')
    expect(t).toContain('over-smoothed')
    noBad(container)
  })
})

describe('UC08 i14-1 sequential convex programming', () => {
  it('Step follows the verified table: first trial rejected with δ̂ = 0.5, δ = 0, ρ halves', () => {
    const { container } = render(<UC08Visual id="i14-1" />)
    click(/^Step$/)
    const t = container.textContent!
    expect(t).toContain('k = 1')
    expect(t).toContain('last trial: δ̂ = 0.5000, δ = 0.0000: rejected')
    expect(t).toContain('ρ_k = 0.2500')
    click(/^Step$/)
    expect(container.textContent).toContain('accepted')
    expect(container.textContent).toContain('x(k) = (1.0000, −0.2500)')
    noBad(container)
  })
  it('Run 10 reaches k = 10; defaults show the gap readout; λ = 0.5 shows the warning', () => {
    const { container } = render(<UC08Visual id="i14-1" />)
    click(/Run 10/)
    expect(container.textContent).toContain('k = 10')
    expect(container.textContent).toContain('gap φ(x(k)) + √2')
    setField('Penalty λ', '0.5')
    expect(container.textContent).toContain('λ is below the multiplier 0.7071')
    expect(container.textContent).not.toContain('gap φ(x(k)) + √2')
    noBad(container)
  })
  it('the maximiser start shows the stall note and Reset restores the defaults', () => {
    const { container } = render(<UC08Visual id="i14-1" />)
    setField('Start x₁⁽⁰⁾', '0.7')
    setField('Start x₂⁽⁰⁾', '0.7')
    click(/^Step$/)
    noBad(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('k = 0')
    expect(container.textContent).toContain('x(k) = (1.0000, 0.0000)')
  })
})

describe('UC08 i14-2 eigenvalue iteration', () => {
  it('default start and the first steps match the reference', () => {
    const { container } = render(<UC08Visual id="i14-2" />)
    expect(container.textContent).toContain('x_kᵀPx_k = 3.00000 · λ_min(P) = 1.38197')
    click(/^Step$/)
    expect(container.textContent).toContain('x_k = (1.00000, −0.50000) · ‖x_k‖₂ = 1.11803')
    expect(container.textContent).toContain('x_kᵀPx_k = 2.50000')
    click(/Run 10/)
    expect(container.textContent).toMatch(/gap = [0-9.]+×10⁻/)
    noBad(container)
  })
  it('x₀ = 0 and a non-positive-definite P give worded states', () => {
    const { container } = render(<UC08Visual id="i14-2" />)
    setField('Start x₀,₁', '0')
    expect(container.textContent).toContain('x = 0: the constraint step is undefined; choose a nonzero start')
    expect(screen.getByRole('button', { name: /^Step$/ }).hasAttribute('disabled')).toBe(true)
    click(/Reset to defaults/)
    setField('P₁₂ = P₂₁', '2')
    setField('P₂₂', '0.5')
    expect(container.textContent).toContain('P must be positive definite for the closed-form step')
    noBad(container)
  })
  it('a start on the larger eigenvector is flagged as a stationary point', () => {
    const { container } = render(<UC08Visual id="i14-2" />)
    setField('P₁₁', '2')
    setField('P₁₂ = P₂₁', '1')
    setField('P₂₂', '2')
    setField('Start x₀,₁', '0.7')
    setField('Start x₀,₂', '0.7')
    expect(container.textContent).toContain('stationary point: not the minimum eigenvalue')
    noBad(container)
  })
})

describe('UC08 i15-1 random hyperplanes', () => {
  it('defaults at load', () => {
    const { container } = render(<UC08Visual id="i15-1" />)
    const t = container.textContent!
    expect(t).toContain('θ = 120.0° = 2.0944 rad · t = cos θ = −0.500000')
    expect(t).toContain('theoretical P = θ/π = 0.666667 · E[x̂₁x̂₂] = (2/π) arcsin t = −0.333333')
    expect(t).toContain('lines drawn N = 0 · separating S = 0 · empirical S/N = — · standard error = —')
    expect(t).toContain('ratio ρ = (2/π) θ/(1 − cos θ) = 0.888889, ≥ α = 0.878567')
    noBad(container)
  })
  it('drawing lines updates the counts; changing θ clears them; reset clears everything', () => {
    const { container } = render(<UC08Visual id="i15-1" />)
    click(/Draw 1000 lines/)
    expect(container.textContent).toContain('lines drawn N = 1000')
    const frac = /empirical S\/N = (0\.\d+)/.exec(container.textContent!)
    expect(frac).not.toBeNull()
    expect(Math.abs(Number(frac![1]) - 2 / 3)).toBeLessThan(0.1)
    click(/Draw 10 lines/)
    expect(container.textContent).toContain('lines drawn N = 1010')
    setField(/Angle θ/, '90')
    expect(container.textContent).toContain('lines drawn N = 0')
    click(/Draw 1 line/)
    expect(container.textContent).toContain('lines drawn N = 1')
    click(/Reset to defaults/)
    expect(container.textContent).toContain('lines drawn N = 0')
    expect(container.textContent).toContain('θ = 120.0°')
    noBad(container)
  })
  it('θ = 0 says the ratio is undefined; θ = 180 gives P = 1 and ρ = 1', () => {
    const { container } = render(<UC08Visual id="i15-1" />)
    setField(/Angle θ/, '0')
    expect(container.textContent).toContain('not defined at θ = 0 (0/0); the limit is +∞')
    click(/Draw 10 lines/)
    // the browser audit flags the literal word "undefined" in figure text, so the wording is "not defined"
    expect(container.textContent).not.toMatch(/NaN|Infinity|undefined/)
    expect(container.textContent).toContain('empirical S/N = 0.0000')
    setField(/Angle θ/, '180')
    expect(container.textContent).toContain('theoretical P = θ/π = 1.000000')
    expect(container.textContent).toContain('ratio ρ = (2/π) θ/(1 − cos θ) = 1.000000')
    noBad(container)
  })
})

describe('UC08 i15-2 convex-concave procedure', () => {
  it('defaults and the first steps match the reference iterates', () => {
    const { container } = render(<UC08Visual id="i15-2" />)
    expect(container.textContent).toContain('f(x_k) = 1.040000')
    click(/^Step$/)
    expect(container.textContent).toContain('x_k = (0.200000, 1.000000) · f(x_k) = 1.000000')
    click(/^Step$/)
    expect(container.textContent).toContain('x_k = (0.388462, 0.942308) · f(x_k) = 0.923462')
    expect(container.textContent).toContain('‖x_k‖² = 1.038846')
    click(/Run 50 steps/)
    expect(container.textContent).toContain('k = 52')
    noBad(container)
  })
  it('a start inside the disk disables Step with a worded message', () => {
    const { container } = render(<UC08Visual id="i15-2" />)
    setField('Start x₀,₂', '0.5')
    expect(container.textContent).toContain('start point is infeasible (‖x0‖ < 1): drag it outside the disk')
    expect(screen.getByRole('button', { name: /^Step$/ }).hasAttribute('disabled')).toBe(true)
    noBad(container)
  })
  it('the antipodal start is a stationary point; a target outside the disk is feasible', () => {
    const { container } = render(<UC08Visual id="i15-2" />)
    setField('Start x₀,₁', '-1')
    setField('Start x₀,₂', '0')
    expect(container.textContent).toContain('stationary point of the procedure, not the global minimizer')
    setField('Target a₁', '1.5')
    expect(container.textContent).toContain('target is feasible: the optimum is a itself (f⋆ = 0)')
    noBad(container)
  })
  it('target at the origin: every circle point is optimal; reset restores the defaults', () => {
    const { container } = render(<UC08Visual id="i15-2" />)
    setField('Target a₁', '0')
    expect(container.textContent).toContain('every point of the circle is optimal (f⋆ = 1)')
    click(/Reset to defaults/)
    expect(container.textContent).toContain('k = 0')
    expect(container.textContent).toContain('f(x_k) = 1.040000')
    noBad(container)
  })
})
