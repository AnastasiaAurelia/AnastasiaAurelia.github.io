import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC07Visual from '../uc07'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC07 i4-1 bakery explorer', () => {
  it('default readouts', () => {
    const { container } = render(<UC07Visual id="i4-1" />)
    const t = container.textContent!
    expect(t).toContain('(4.00, 6.00)')
    expect(t).toContain('44.00')
    expect(t).toContain('same corner as the original plan')
    expect(t).toContain('[6.00, 11.33]')
    expect(t).toContain('[14.00, 30.00]')
    expect(t).toContain('[6.00, unbounded)')
    expect(t).toContain('[4.00, 12.00]')
    expect(t).toContain('[1.67, 5.00]')
    noBad(container)
  })
  it('kink at b1 = 6, tie at c1 = c2 = 4, corner change at c2 = 6, reset', () => {
    const { container } = render(<UC07Visual id="i4-1" />)
    setField(/Oven hours/, '6')
    expect(container.textContent).toContain('kink: left 5.00, right 3.50')
    click(/Reset/)
    setField(/Loaf profit/, '4')
    expect(container.textContent).toContain('tie: every point from (4.00, 6.00) to (2.00, 8.00) is optimal; showing (4.00, 6.00)')
    expect(container.textContent).toContain('not unique at this setting')
    click(/Reset/)
    setField(/Roll profit/, '6')
    expect(container.textContent).toContain('58.00')
    expect(container.textContent).toContain('the corner has changed')
    noBad(container)
  })
})

describe('UC07 i4-2 Tern what-if', () => {
  it('cases (a), (b), (c)', () => {
    const { container } = render(<UC07Visual id="i4-2" />)
    expect(container.textContent).toContain('certified by the 100% rule')
    click(/Case \(a\)/)
    expect(container.textContent).toContain('0.719')
    expect(container.textContent).toContain('71.50')
    click(/Case \(b\)/)
    expect(container.textContent).toContain('1.250')
    expect(container.textContent).toContain('basis still optimal, rule silent')
    click(/Case \(c\)/)
    expect(container.textContent).toContain('1.375')
    expect(container.textContent).toContain('99.00')
    expect(container.textContent).toContain('90.00')
    expect(container.textContent).toContain('9.00')
    noBad(container)
  })
})

describe('UC07 i5-1 mixing', () => {
  it('defaults, optimum, linking message', () => {
    const { container } = render(<UC07Visual id="i5-1" />)
    expect(container.textContent).toContain('0.333')
    expect(container.textContent).toContain('0.111')
    click(/Go to optimum/)
    expect(container.textContent).toContain('Shortfall from the optimum 1/9: 0.000')
    setField(/x₁/, '0.8')
    setField(/x₂/, '0.5')
    expect(container.textContent).toContain('x₃ cannot be negative')
    noBad(container)
  })
})

describe('UC07 i5-2 any 2x2 game', () => {
  it('library game defaults', () => {
    const { container } = render(<UC07Visual id="i5-2" />)
    const t = container.textContent!
    expect(t).toContain('no saddle point')
    expect(t).toContain('0.3750 (3/8)')
    expect(t).toContain('−0.1250 (−1/8)')
    noBad(container)
  })
})

describe('UC07 i6-1 big-M', () => {
  it('defaults, too-small constants, set-to-smallest', () => {
    const { container } = render(<UC07Visual id="i6-1" />)
    expect(container.textContent).toContain('Kept points: 58')
    expect(container.textContent).toContain('exact')
    setField(/^M_A/, '17')
    expect(container.textContent).toContain('Kept points: 57')
    expect(container.textContent).toContain('(8, 8)')
    expect(container.textContent).toContain('too small: real solutions are cut off')
    click(/smallest valid/)
    expect(container.textContent).toContain('Kept points: 58')
    setField(/^M_A/, '0')
    setField(/^M_B/, '0')
    expect(container.textContent).toContain('Kept points: 1')
    noBad(container)
  })
})

describe('UC07 i6-2 fixed charge', () => {
  it('defaults and tight M', () => {
    const { container } = render(<UC07Visual id="i6-2" />)
    expect(container.textContent).toContain('279.2')
    expect(container.textContent).toContain('77.2')
    click(/Use tight M/)
    expect(container.textContent).toContain('232.5')
    expect(container.textContent).toContain('30.5')
    noBad(container)
  })
})
