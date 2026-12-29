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

describe('UC08 chapters 1–3: every static figure and interactive renders', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi][123]-/.test(id))
  it('has 19 ids for chapters 1–3', () => expect(ids).toHaveLength(19))
  for (const id of ids) {
    it(`${id} renders a figure with an accessible svg and no NaN`, () => {
      const { container } = render(<UC08Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"]').length).toBeGreaterThan(0)
      noBad(container)
    })
  }
})

describe('UC08 i1-1 subgradient method', () => {
  it('default readouts', () => {
    const { container } = render(<UC08Visual id="i1-1" />)
    const t = container.textContent!
    expect(t).toContain('x^(100) = (0.9479, 0.5757)')
    expect(t).toContain('f(x^(100)) = 1.1799')
    expect(t).toContain('f_best^(100) = 1.0330')
    expect(t).toContain('gap f_best − f⋆ = 0.03301')
    expect(t).toContain('R = 3.536, G = 3.162')
    expect(t).toContain('Theorem 1.4 bound = 2.135')
    expect(t).toContain('active piece at x^(100)')
  })
  it('Polyak reaches the optimum and stops; reset restores defaults', () => {
    const { container } = render(<UC08Visual id="i1-1" />)
    click('Polyak')
    const t = container.textContent!
    expect(t).toContain('gap f_best − f⋆ = 0 (optimum reached; shown at the axis floor)')
    expect(t).toContain('optimal point reached, iteration stops')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('gap f_best − f⋆ = 0.03301')
  })
  it('constant step size preset', () => {
    const { container } = render(<UC08Visual id="i1-1" />)
    click('constant step size')
    const t = container.textContent!
    expect(t).toContain('x^(100) = (1.0200, 0.6900)')
    expect(t).toContain('gap f_best − f⋆ = 0.1500')
    expect(t).toContain('Theorem 1.4 bound = 1.243')
  })
  it('rejects an out-of-range typed value with a worded message', () => {
    const { container } = render(<UC08Visual id="i1-1" />)
    setField(/Iterations K/, '900')
    expect(container.textContent).toContain('Iterations K must be between 1 and 500')
  })
})

describe('UC08 i1-2 alternating projections', () => {
  it('starts at k = 1 and steps through the default trace', () => {
    const { container } = render(<UC08Visual id="i1-2" />)
    expect(container.textContent).toContain('k = 1')
    expect(container.textContent).toContain('distance to disc = 2.4721; distance to line = 1.7889')
    click('Step')
    expect(container.textContent).toContain('k = 2')
    expect(container.textContent).toContain('x^(k) = (1.7889, 0.8944)')
    expect(container.textContent).toContain('sets intersect: iterates converge to a point of the chord')
    noBad(container)
  })
  it('disjoint radius reports the gap and never "converged"; touching radius has its own status', () => {
    const { container } = render(<UC08Visual id="i1-2" />)
    setField(/Radius r/, '1.5')
    expect(container.textContent).toContain('sets are disjoint: the distance cannot reach 0; it settles at 0.2889')
    expect(container.textContent).not.toMatch(/converged:|stopping test met/)
    click(/Touching radius/)
    expect(container.textContent).toContain('sets touch at the single point (0.8, 1.6)')
    noBad(container)
  })
})

describe('UC08 i2-1 projected subgradient', () => {
  it('default readouts', () => {
    const { container } = render(<UC08Visual id="i2-1" />)
    const t = container.textContent!
    expect(t).toContain('x^(30) = (0.4472, 0.8944)')
    expect(t).toContain('f⋆ = 3.7639')
    expect(t).toContain('R = 1.9919; G = √5 = 2.2361; bound = 0.8895')
    expect(t).toContain('constraint active, smooth optimum')
  })
  it('large radius shows the kink regime, and the lattice start hits the kink exactly', () => {
    const { container } = render(<UC08Visual id="i2-1" />)
    setField(/Radius r/, '3')
    expect(container.textContent).toContain('constraint inactive, optimum at kink (2, 2)')
    setField(/Start x\^\(1\) x1/, '0')
    setField(/Start x\^\(1\) x2/, '0')
    expect(container.textContent).toContain('exact hit of the kink: sign(0) = 0 gives g = 0')
    noBad(container)
  })
})

describe('UC08 i2-2 primal-dual iteration', () => {
  it('default eigenvalues and verdict; ρ = 0 spirals out; repeated eigenvalue shown as real', () => {
    const { container } = render(<UC08Visual id="i2-2" />)
    let t = container.textContent!
    expect(t).toContain('μ1 = 0.7500 + 0.4330i')
    expect(t).toContain('spectral radius max|μ| = 0.8660')
    expect(t).toContain('contracts')
    setField(/Augmentation/, '0')
    t = container.textContent!
    expect(t).toContain('no augmentation: pure rotation scaled by sqrt(1 + α²)')
    expect(t).toContain('expands')
    setField(/Augmentation/, '2')
    expect(container.textContent).toContain('μ1 = 0.5000, μ2 = 0.5000')
    noBad(container)
  })
  it('divergence is reported instead of overflowing', () => {
    const { container } = render(<UC08Visual id="i2-2" />)
    setField(/Augmentation/, '0')
    setField(/Step α/, '2')
    setField(/Steps K/, '200')
    expect(container.textContent).toContain('diverged (distance > 10^6)')
    noBad(container)
  })
})

describe('UC08 i3-1 simplex divergences', () => {
  it('KL defaults, then Euclidean', () => {
    const { container } = render(<UC08Visual id="i3-1" />)
    let t = container.textContent!
    expect(t).toContain('D(x, y) = 0.6758; D(x, p) = 0.3344; D(p, y) = 0.0872')
    expect(t).toContain('slack D(x, y) − D(x, p) − D(p, y) = 0.2542')
    expect(t).toContain('D(y, x) = 0.6349')
    expect(t).toContain('½‖x − y‖₁² = 0.5000')
    click('Euclidean')
    t = container.textContent!
    expect(t).toContain('D(x, y) = 0.2100; D(x, p) = 0.0900; D(p, y) = 0.0300')
    expect(t).toContain('slack D(x, y) − D(x, p) − D(p, y) = 0.0900')
    noBad(container)
  })
  it('y already in C is reported', () => {
    const { container } = render(<UC08Visual id="i3-1" />)
    setField(/Threshold c/, '0.9')
    expect(container.textContent).toContain('y already in C: projection is y itself')
    noBad(container)
  })
})

describe('UC08 i3-2 mirror descent versus projected subgradient', () => {
  it('default readouts (n = 1000, K = 200)', () => {
    const { container } = render(<UC08Visual id="i3-2" />)
    const t = container.textContent!
    expect(t).toContain('α_E = 1.314×10⁻²; α_P = 1.117×10⁻⁴')
    expect(t).toContain('f(x^(1)) = 13.738')
    expect(t).toContain('f_best^(200), entropic: 0.1677')
    expect(t).toContain('f_best^(200), Euclidean: 3.045')
    expect(t).toContain('ratio Euclidean / entropic = 18')
    expect(t).toContain('√(n − 1) = 31.607; √(2 log n) = 3.717')
    noBad(container)
  })
  it('n = 10 shows the small-n note; tune both and reset work', () => {
    const { container } = render(<UC08Visual id="i3-2" />)
    click('10')
    expect(container.textContent).toContain('small n: the Euclidean constant 3.00 is close to the entropic 2.15')
    click('tune both')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('f_best^(200), entropic: 0.1677')
  })
})
