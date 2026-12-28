import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC01Visual from '../uc01'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))

describe('UC01 ch13–15: every figure renders real numbers and exposes an accessible name', () => {
  for (const id of ['f13-1', 'f13-2', 'f13-3', 'f13-4', 'i13-1', 'i13-2', 'f14-1', 'f14-2', 'i14-1', 'i14-2', 'f15-1', 'f15-2', 'f15-3', 'f15-4', 'i15-1', 'i15-2']) {
    it(`${id} renders`, () => {
      const { container } = render(<UC01Visual id={id} />)
      clean(container)
      expect(container.querySelector('figure')).not.toBeNull()
      for (const svg of container.querySelectorAll('svg')) expect(svg.getAttribute('aria-label') ?? '').not.toBe('')
    })
  }
})

describe('UC01 ch13–15 interactive states', () => {
  it('i13-1 default readouts, presets and edge cases', () => {
    const { container } = render(<UC01Visual id="i13-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('Verdict: positive definite')
    expect(t()).toContain('λ1 = 21.817, λ2 = 0.183; directions 73.15° and 163.15°')
    expect(t()).toContain('f = 2.000(x + 3.000y)² + 2.000y²')
    expect(t()).toContain('ellipse, semi-axes 0.214 and 2.335, area 1.571')
    expect(t()).toContain('f(P) = 10.000')
    click(/borderline c = 18/)
    expect(t()).toContain('Verdict: positive semidefinite')
    expect(t()).toContain('no second pivot: singular')
    expect(t()).toContain('two parallel lines at distance 0.224')
    click(/indefinite c = 7/)
    expect(t()).toContain('Verdict: indefinite')
    expect(t()).toContain('f = 2.000(x + 3.000y)² − 11.000y²')
    expect(t()).toContain('hyperbola, vertices at distance 0.302 along 56.31°')
    click(/Lecture 25/)
    expect(t()).toContain('det > 0 is not enough')
    click(/negative definite/)
    expect(t()).toContain('empty: f is never 1')
    click(/Reset to defaults/)
    expect(t()).toContain('Verdict: positive definite')
    clean(container)
  })
  it('i13-2 pivots and a zero in a pivot position', () => {
    const { container } = render(<UC01Visual id="i13-2" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('pivots: d1 = 1.000, d2 = −3.000, d3 = 2.333')
    expect(t()).toContain('positive pivots: 2, negative pivots: 1')
    expect(t()).toContain('eigenvalues greater than s: 2')
    expect(t()).toContain('det(A − sI) = −7.000')
    const range = container.querySelector('input[type="range"]') as HTMLInputElement
    fireEvent.change(range, { target: { value: '1' } })
    expect(t()).toContain('zero in pivot position')
    fireEvent.change(range, { target: { value: '2' } })
    expect(t()).toContain('pivots: d1 = −1.000, d2 = 3.000, d3 = −2.333')
    clean(container)
  })
  it('i14-1 default, preset and invalid input', () => {
    const { container } = render(<UC01Visual id="i14-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('y and x are orthogonal')
    expect(t()).toContain('yᵀy is not a length: it is 0')
    click(/Worked example 14.2/)
    expect(t()).toContain('not orthogonal')
    expect(t()).toContain('16.000')
    const field = screen.getByLabelText(/Real part of y1/) as HTMLInputElement
    fireEvent.change(field, { target: { value: 'abc' } })
    expect(t()).toContain('enter numbers')
    clean(container)
  })
  it('i14-2 default counts and the p = 1 note', () => {
    const { container } = render(<UC01Visual id="i14-2" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('1,048,576')
    expect(t()).toContain('5,120')
    expect(t()).toContain('204.8')
    expect(t()).toContain('recurrence agrees with formula: yes')
    expect(t()).toContain('bars not drawn to scale')
    const range = container.querySelector('input[type="range"]') as HTMLInputElement
    fireEvent.change(range, { target: { value: '1' } })
    expect(t()).toContain('for n = 2 the FFT is the single product F₂')
    clean(container)
  })
  it('i15-1 default B, singular M, and 5I', () => {
    const { container } = render(<UC01Visual id="i15-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('B = M⁻¹AM = [[1, −4], [1, 6]]')
    expect(t()).toContain('B is similar to A: same trace, determinant and eigenvalues')
    expect(t()).toContain('45.00° (λ = 5); 153.43° (λ = 2)')
    expect(t()).toContain('135.00° (λ = 5); 165.96° (λ = 2)')
    const select = container.querySelector('select') as HTMLSelectElement
    fireEvent.change(select, { target: { value: '5i' } })
    expect(t()).toContain('B = M⁻¹AM = [[5, 0], [0, 5]]')
    expect(t()).toContain('5I is alone in its family')
    fireEvent.change(select, { target: { value: 'cx' } })
    expect(t()).toContain('no real eigenvectors')
    clean(container)
  })
  it('i15-2 default verdict and invalid lists', () => {
    const { container } = render(<UC01Visual id="i15-2" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('Not similar: same eigenvalue 0 (4 times), same number of eigenvectors, but rank (J − λI)² differs: 1 versus 0')
    const block1 = screen.getByLabelText(/Matrix 1 block sizes/)
    fireEvent.change(block1, { target: { value: '3,2' } })
    expect(t()).toContain('block sizes add up to 5, but n = 4')
    expect(t()).not.toContain('Not similar')
    fireEvent.change(block1, { target: { value: '0,4' } })
    expect(t()).toContain('block sizes must be positive whole numbers')
    fireEvent.change(block1, { target: { value: '2,2' } })
    expect(t()).toContain('Similar: same block sizes')
    clean(container)
  })
})
