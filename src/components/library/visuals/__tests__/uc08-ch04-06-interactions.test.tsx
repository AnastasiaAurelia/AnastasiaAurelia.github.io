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

describe('UC08 chapters 4–6: every static figure and interactive renders', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi][456]-/.test(id))
  it('has 21 ids for chapters 4–6', () => expect(ids).toHaveLength(21))
  for (const id of ids) {
    it(`${id} renders a figure with an accessible svg and no NaN`, () => {
      const { container } = render(<UC08Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"]').length).toBeGreaterThan(0)
      noBad(container)
    })
  }
})

describe('UC08 i4-1 stochastic subgradient method', () => {
  it('default readouts', () => {
    const { container } = render(<UC08Visual id="i4-1" />)
    const t = container.textContent!
    expect(t).toContain('R = 2.5000')
    expect(t).toContain('G² = 5 + 2σ² = 7.0000')
    expect(t).toContain('bound B_K = 1.3066')
    expect(t).toContain('= (5 + 2σ²)/5 = 1.4000')
  })
  it('σ = 0, constant rule, large step and reset', () => {
    const { container } = render(<UC08Visual id="i4-1" />)
    setField(/Noise σ/, '0')
    expect(container.textContent).toContain('no noise: deterministic subgradient method')
    click('constant')
    setField(/Step scale α0/, '1')
    expect(container.textContent).toContain('large constant step')
    expect(container.textContent).toContain('predicted floor α0 G²/2 = 2.5000')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('bound B_K = 1.3066')
    expect(container.textContent).not.toContain('no noise')
  })
  it('average of 50 runs adds a readout; New noise changes the seed', () => {
    const { container } = render(<UC08Visual id="i4-1" />)
    click('Average of 50 runs')
    expect(container.textContent).toContain('mean over 50 runs of f(x(K))')
    click('New noise')
    noBad(container)
  })
})

describe('UC08 i4-2 randomized Kaczmarz', () => {
  it('default readouts', () => {
    const { container } = render(<UC08Visual id="i4-2" />)
    const t = container.textContent!
    expect(t).toContain('‖A‖_F² = 5.0000; σ_min(A)² = 2.0000')
    expect(t).toContain('(0.200, 0.400, 0.400)')
    expect(t).toContain('contraction factor 1 − κ = 0.6000')
    expect(t).toContain('guaranteed steps to E‖e‖² ≤ 10⁻⁵: 26')
    expect(t).toContain('one-step expected error = 2.8000')
    expect(t).toContain('consistent system: noise vanishes at x⋆')
  })
  it('uniform factor, cyclic hides the bound, stepping works', () => {
    const { container } = render(<UC08Visual id="i4-2" />)
    click('uniform')
    expect(container.textContent).toContain('contraction factor 1 − κ = 0.6667')
    click('cyclic')
    expect(container.textContent).toContain('deterministic order: Theorem 4.8 does not apply')
    click('∝ squared norm')
    click('Step once')
    expect(container.textContent).toContain('step t = 1 of 40')
    click('Run')
    expect(container.textContent).toContain('step t = 40 of 40')
    expect(container.textContent).toContain('< 1e-12')
    noBad(container)
  })
})

describe('UC08 i5-1 gradient step', () => {
  it('default readouts', () => {
    const { container } = render(<UC08Visual id="i5-1" />)
    const t = container.textContent!
    expect(t).toContain('g = r′(x) = −0.82928; x⁺ = 0.46586')
    expect(t).toContain('r(x) = 0.87034; r(x⁺) = 0.70497; m(x⁺) = 0.80156')
    expect(t).toContain('guaranteed decrease q = α(1 − Lα/2) g² = 0.06877; actual decrease = 0.16537; slack = 0.09659')
    expect(t).toContain('α ≤ 1/L: safe range')
  })
  it('edge cases', () => {
    const { container } = render(<UC08Visual id="i5-1" />)
    setField(/Base point x/, '0')
    expect(container.textContent).toContain("x is stationary: r′(x) = 0, the step does not move")
    setField(/Base point x/, '1.5')
    setField(/Smoothness constant L/, '3')
    expect(container.textContent).toContain('L below the true smoothness constant 5: the parabola is not a valid upper bound')
    setField(/Step α/, '0')
    expect(container.textContent).toContain('α = 0: no step')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('x⁺ = 0.46586')
  })
})

describe('UC08 i5-2 landscapes', () => {
  it('default monkey run leaves at step 54', () => {
    const { container } = render(<UC08Visual id="i5-2" />)
    const t = container.textContent!
    expect(t).toContain('left the region at step 54 (f → −∞ along a valley)')
    expect(t).toContain('polar angle of the iterate: 60.0°')
    noBad(container)
  })
  it('ridge, many saddles, twin', () => {
    const { container } = render(<UC08Visual id="i5-2" />)
    click('snap to ridge y = 0')
    expect(container.textContent).toContain('approaching the degenerate saddle along a ridge')
    click(/Many saddles/)
    expect(container.textContent).toContain('converged to minimum (1, 1)')
    setField(/Start x/, '0')
    expect(container.textContent).toContain('converged to saddle (0, 1)')
    click(/show perturbed twin/)
    expect(container.textContent).toContain('twin:')
    noBad(container)
  })
})

describe('UC08 i6-1 cutting-plane lab', () => {
  it('default readouts at k = 0', () => {
    const { container } = render(<UC08Visual id="i6-1" />)
    const t = container.textContent!
    expect(t).toContain('k = 0 queries; area of P_k = 16.00; inequalities: 4')
    expect(t).toContain('next query (0.0000, 0.0000); f there = 2.0000 on piece 3')
    expect(t).toContain('f_best − f⋆ = —')
    expect(t).toContain('affine invariant: iterates unchanged under stretching')
  })
  it('one query: CG second point and ratio 0.500', () => {
    const { container } = render(<UC08Visual id="i6-1" />)
    click('Query once')
    const t = container.textContent!
    expect(t).toContain('k = 1 queries; area of P_k = 8.000; inequalities: 5')
    expect(t).toContain('next query (−0.3333, 0.9167); f there = 2.5833 on piece 2')
    expect(t).toContain('= 0.500')
    expect(t).toContain('f_best − f⋆ = 1.000')
  })
  it('Run to 25, then methods, deep cuts and stretch restart the run', () => {
    const { container } = render(<UC08Visual id="i6-1" />)
    click('Run to 25')
    expect(container.textContent).toContain('k = 25 queries')
    click('Chebyshev')
    expect(container.textContent).toContain('k = 0 queries')
    expect(container.textContent).toContain('not affine invariant')
    click('MVE')
    click('Run 10')
    expect(container.textContent).toContain('k = 10 queries')
    noBad(container)
    // deep cuts reach the optimum exactly and collapse the polygon: the run stops with a worded message
    click('Deep')
    click('Run to 25')
    expect(container.textContent).toContain('localization polygon too small to draw (area below 1e-12)')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('k = 0 queries; area of P_k = 16.00')
  })
  it('Chebyshev with stretch 4 reports the tie', () => {
    const { container } = render(<UC08Visual id="i6-1" />)
    click('Chebyshev')
    setField(/Stretch s/, '4')
    expect(container.textContent).toContain('tie: midpoint of the Chebyshev centers')
    click('Query once')
    expect(container.textContent).toContain('next query (0.0000, 1.3090)')
  })
})

describe('UC08 i6-2 worst-case cut', () => {
  it('default readouts', () => {
    const { container } = render(<UC08Visual id="i6-2" />)
    const t = container.textContent!
    expect(t).toContain('q = (0.3333, 0.3333); polygon area 0.5000')
    expect(t).toContain('ρ(θ) = 0.5556; ρ(θ + 180°) = 1 − ρ(θ) = 0.4444')
    expect(t).toContain('worst case max ρ = 0.5556, first maximizer at θ = 0.0°')
    expect(t).toContain('−log₂(max ρ) = 0.848')
  })
  it('presets, polygons and the symmetric square', () => {
    const { container } = render(<UC08Visual id="i6-2" />)
    click(/Corner/)
    expect(container.textContent).toContain('worst case max ρ = 0.9600')
    click('Chebyshev center')
    expect(container.textContent).toContain('worst case max ρ = 0.6569')
    click('Square')
    expect(container.textContent).toContain('centrally symmetric: every cut keeps exactly 1/2')
    click('Trapezoid')
    click('Analytic center')
    expect(container.textContent).toContain('q = (−0.6498, 1.0515)')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('q = (0.3333, 0.3333)')
  })
})
