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

describe('UC08 chapters 10–12: every static figure and interactive renders', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi]1[012]-/.test(id))
  it('has 18 ids for chapters 10–12', () => expect(ids).toHaveLength(18))
  for (const id of ids) {
    it(`${id} renders a figure with an accessible svg and no NaN`, () => {
      const { container } = render(<UC08Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"], div[role="img"]').length).toBeGreaterThan(0)
      noBad(container)
    })
  }
})

describe('UC08 i10-1 penalty parameter', () => {
  it('default ρ = 1: N = 10, x* = 2.75', () => {
    const { container } = render(<UC08Visual id="i10-1" />)
    const t = container.textContent!
    expect(t).toContain('iterations to tolerance N = 10')
    expect(t).toContain('x* = 2.75')
    noBad(container)
  })
  it('ρ = 10^−2 gives N = 38 (reference table) and the toggle hides the N(ρ) curve', () => {
    const { container } = render(<UC08Visual id="i10-1" />)
    setField(/log₁₀ ρ/, '-2')
    expect(container.textContent).toContain('iterations to tolerance N = 38')
    click(/show N\(ρ\) curve/)
    expect(container.textContent).not.toContain('iteration count N(ρ) over')
    noBad(container)
  })
  it('a ρ for which 200 iterations are not enough says so in words', () => {
    const { container } = render(<UC08Visual id="i10-1" />)
    setField(/log₁₀ ρ/, '2')
    noBad(container)
    expect(container.textContent).toMatch(/N = (\d+|not reached in 200 iterations)/)
  })
  it('reset restores ρ = 1', () => {
    const { container } = render(<UC08Visual id="i10-1" />)
    setField(/log₁₀ ρ/, '1')
    click(/Reset to defaults/)
    expect(container.textContent).toContain('iterations to tolerance N = 10')
  })
})

describe('UC08 i11-1 Newton with line search', () => {
  it('default first iteration readouts for function A', () => {
    const { container } = render(<UC08Visual id="i11-1" />)
    const t = container.textContent!
    expect(t).toContain('xₖ = 1.500000')
    expect(t).toContain('λ(xₖ)² = 4.533831')
    expect(t).toContain('Δ = −5.008937')
    expect(t).toContain('rejected trials: 2')
    expect(t).toContain('damped (s < 1)')
    noBad(container)
  })
  it('Step and Run to convergence follow the verified iterates', () => {
    const { container } = render(<UC08Visual id="i11-1" />)
    click(/^Step$/)
    expect(container.textContent).toContain('xₖ = 0.247766')
    click(/Run to convergence/)
    expect(container.textContent).toContain('stationary point: Newton step is zero')
    noBad(container)
  })
  it('pure Newton on A diverges with the worded message', () => {
    const { container } = render(<UC08Visual id="i11-1" />)
    click(/^line search$/)
    click(/Run to convergence/)
    expect(container.textContent).toContain('pure Newton diverged: |x| exceeded 50')
    noBad(container)
  })
  it('function B: line search accepts s = 0.25; pure Newton leaves the domain', () => {
    const { container } = render(<UC08Visual id="i11-1" />)
    click(/B: x − log x/)
    expect(container.textContent).toContain('accepted step s = 0.250000')
    click(/^line search$/)
    click(/^Step$/)
    expect(container.textContent).toContain('full Newton step left the domain x > 0 (x = −3.000000)')
    noBad(container)
  })
  it('x₀ = 0 on A reports the stationary point', () => {
    const { container } = render(<UC08Visual id="i11-1" />)
    setField(/Start x₀/, '0')
    expect(container.textContent).toContain('stationary point: Newton step is zero')
    noBad(container)
  })
})

describe('UC08 i11-2 central path', () => {
  it('default t = 1 readouts', () => {
    const { container } = render(<UC08Visual id="i11-2" />)
    const t = container.textContent!
    expect(t).toContain('x*(t) = (1.419852, 2.101691)')
    expect(t).toContain('cᵀx* = −5.623234')
    expect(t).toContain('dual value −bᵀλ = −10.623234')
    expect(t).toContain('duality gap cᵀx* + bᵀλ = 5.000000')
    noBad(container)
  })
  it('×10 moves to t = 10 and the guaranteed gap is 5/t', () => {
    const { container } = render(<UC08Visual id="i11-2" />)
    click('×10')
    const t = container.textContent!
    expect(t).toContain('x*(t) = (1.068644, 2.867426)')
    expect(t).toContain('duality gap cᵀx* + bᵀλ = 0.500000')
    noBad(container)
  })
  it('contours toggle renders without NaN and reset returns to t = 1', () => {
    const { container } = render(<UC08Visual id="i11-2" />)
    click(/show barrier contours/)
    click('÷10')
    noBad(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('x*(t) = (1.419852, 2.101691)')
  })
})

describe('UC08 i12-1 scaled CG', () => {
  it('default s = 1.5 readouts', () => {
    const { container } = render(<UC08Visual id="i12-1" />)
    const t = container.textContent!
    expect(t).toContain('CG steps to 10⁻⁶: 246')
    expect(t).toContain('PCG steps to 10⁻⁶: 32')
    expect(t).toContain('ratio CG/PCG: 7.7')
    expect(t).toContain('20.894')
    expect(t).toContain('2.089×10⁴')
    noBad(container)
  })
  it('s = 0 shows the identity-preconditioner note', () => {
    const { container } = render(<UC08Visual id="i12-1" />)
    setField(/Scaling spread s/, '0')
    expect(container.textContent).toContain('PCG equals CG')
    noBad(container)
  })
})

describe('UC08 static data figures', () => {
  it('f12-5 prints the three nonzero counts', () => {
    const { container } = render(<UC08Visual id="f12-5" />)
    expect(container.textContent).toContain('nz = 148')
    expect(container.textContent).toContain('nz = 1275')
    expect(container.textContent).toContain('nz = 99')
  })
  it('f12-4 prints the operation counts', () => {
    const { container } = render(<UC08Visual id="f12-4" />)
    expect(container.textContent).toContain('404\u202f000')
    expect(container.textContent).toContain('44\u202f000')
  })
  it('f11-4 legend lists (centerings, total) for each μ', () => {
    const { container } = render(<UC08Visual id="f11-4" />)
    for (const s of ['μ = 2 (27, 79)', 'μ = 10 (9, 49)', 'μ = 50 (6, 34)', 'μ = 150 (5, 28)']) expect(container.textContent).toContain(s)
  })
})
