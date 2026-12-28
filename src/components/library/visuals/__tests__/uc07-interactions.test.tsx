import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC07Visual from '../uc07'
import { VISUAL_IDS } from '../uc07-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC07 ch01–03 — every id renders real numbers', () => {
  for (const id of VISUAL_IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC07Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      noBad(container)
    })
  }
})

describe('UC07 i1-1 David', () => {
  it('defaults, an infeasible plan, rejection, optimum button', () => {
    const { container } = render(<UC07Visual id="i1-1" />)
    expect(container.textContent).toContain('160.0')
    expect(container.textContent).toContain('Feasible')
    expect(container.textContent).toContain('Gap to best known (160): 0.0')
    setField(/Kits K/, '40')
    expect(container.textContent).toContain('Infeasible: violates gathering, smoothing')
    expect(container.textContent).toContain('Gap to best known (160): n/a')
    setField(/Kits K/, '60')
    expect(container.textContent).toContain('K must be between 0 and 55')
    expect(container.textContent).toContain('Infeasible: violates gathering, smoothing')
    noBad(container)
    click(/Go to optimum/)
    expect(container.textContent).toContain('Feasible')
    click(/Reset/)
    expect(container.textContent).toContain('160.0')
  })
})

describe('UC07 i1-2 chord test', () => {
  it('function 1 holds, function 3 fails at its defaults, x = y, sqrt rejection', () => {
    const { container } = render(<UC07Visual id="i1-2" />)
    for (const t of ['3.0000', '9.0000', '13.0000', 'inequality holds']) expect(container.textContent).toContain(t)
    fireEvent.change(screen.getByRole('combobox', { name: /Function/ }), { target: { value: '3' } })
    for (const t of ['−1.0000', '−4.0000', 'inequality FAILS: f is not convex']) expect(container.textContent).toContain(t)
    fireEvent.change(screen.getByRole('combobox', { name: /Function/ }), { target: { value: '5' } })
    expect(container.textContent).toContain('5.5000')
    fireEvent.change(screen.getByRole('combobox', { name: /Function/ }), { target: { value: '4' } })
    setField(/^x$/, '-1')
    expect(container.textContent).toContain('x must be between 0 and 9')
    setField(/^x$/, '9')
    expect(container.textContent).toContain('x and y are equal: the inequality is an equality')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('13.0000')
  })
})

describe('UC07 i2-1 rotate objective', () => {
  it('defaults and shadow price formula', () => {
    const { container } = render(<UC07Visual id="i2-1" />)
    for (const t of ['(4.00, 3.00)', '17.000', 'unique optimum', '(1), (2)', 'shadow price 7/5']) expect(container.textContent).toContain(t)
    setField(/Right-hand side change/, '1')
    expect(container.textContent).toContain('18.400')
    setField(/Right-hand side change/, '3')
    expect(container.textContent).toContain('corner changed: formula no longer applies')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('17.000')
  })
  it('minimise gives the origin', () => {
    const { container } = render(<UC07Visual id="i2-1" />)
    click(/minimise/)
    expect(container.textContent).toContain('(0.00, 0.00)')
    noBad(container)
  })
})

describe('UC07 i3-1 simplex stepper', () => {
  it('default run: pivots to (4, 3), z = 17', () => {
    const { container } = render(<UC07Visual id="i3-1" />)
    expect(container.textContent).toContain('Basis: {s1, s2, s3, s4}')
    click(/^Step$/)
    expect(container.textContent).toContain('Entering: y, ratios: s1: 5, s2: 15, s3: 8, s4: 4, leaving: s4')
    click(/^Step$/)
    expect(container.textContent).toContain('Pivots so far: 1')
    expect(container.textContent).toContain('z = 12')
    for (let i = 0; i < 4; i++) click(/^Step$/)
    expect(container.textContent).toContain('Point (x, y) = (4, 3)')
    expect(container.textContent).toContain('z = 17')
    expect(container.textContent).toContain('Optimal: all reduced costs ≤ 0')
    expect(container.textContent).toContain('−7/5')
    noBad(container)
    click(/Back/)
    expect(container.textContent).toContain('Pivots so far: 2')
    click(/Reset/)
    expect(container.textContent).toContain('Pivots so far: 0')
  })
  it('c = (−1, −2): optimal at the start; manual mode rejects a bad column', () => {
    const { container } = render(<UC07Visual id="i3-1" />)
    setField(/c1/, '-1')
    setField(/c2/, '-2')
    expect(container.textContent).toContain('Optimal at the start: every reduced cost is ≤ 0')
    click(/manual/)
    setField(/c1/, '2')
    setField(/c2/, '3')
    click(/manual/)
    click(/Choose s1 as the entering variable/)
    expect(container.textContent).toContain('This column cannot enter: its reduced cost is not positive')
    click(/Choose x as the entering variable/)
    expect(container.textContent).toContain('Entering: x')
    noBad(container)
  })
})

describe('UC07 i3-2 cycling', () => {
  it('largest coefficient cycles after six pivots; Bland escapes', () => {
    const { container } = render(<UC07Visual id="i3-2" />)
    expect(container.textContent).toContain('Basis: (x5, x6, x7)')
    expect(container.textContent).toContain('Ratios: x5: 0, x6: 0, tie')
    click(/^Run$/)
    expect(container.textContent).toContain('Basis repeated: cycle of length 6 (pivots 1–6). Continuing would loop forever.')
    expect(container.textContent).toContain('Degenerate pivot: Δ = 0, the point did not move')
    click(/^Step$/)
    expect(container.textContent).toContain('lap 2')
    click(/^Bland$/)
    expect(container.textContent).toContain('Rule changed: restarted')
    click(/^Run$/)
    expect(container.textContent).toContain('Optimal: z = 17/4')
    expect(container.textContent).toContain('16/5')
    expect(container.textContent).not.toMatch(/5\.333|3\.2\b/)
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('Pivot 0')
  })
})
