import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC06Visual from '../uc06'

afterEach(cleanup)
const text = (c: HTMLElement) => c.textContent ?? ''
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC06 ch13 interactives', () => {
  it('i13-1 defaults, failure far out for x², guaranteed radius for 1/(1 + x²), Reset', () => {
    const { container } = render(<UC06Visual id="i13-1" />)
    expect(text(container)).toContain('0.21')
    expect(text(container)).toContain('W < ε: this δ works at c')
    expect(text(container)).toContain('c* = 2.4500')
    setField(/^c$/, '3')
    expect(text(container)).toContain('0.61')
    expect(text(container)).toContain('W > ε: bad pair')
    fireEvent.click(screen.getByRole('button', { name: '1/(1 + x²)' }))
    expect(text(container)).toContain('guaranteed δ_g = ε/0.649519 = 0.769800')
    fireEvent.click(screen.getByRole('button', { name: /Set δ = guaranteed/ }))
    expect(text(container)).toContain('δ ≤ δ_g: works at every c')
    expect(text(container)).toContain('sampled on 4001 points')
    expect(text(container)).not.toMatch(/NaN|Infinity|undefined/)
    fireEvent.click(screen.getByRole('button', { name: /Reset/ }))
    expect(text(container)).toContain('c* = 2.4500')
  })
  it('i13-1 δ² ≥ ε wording and δ_g beyond the slider', () => {
    const { container } = render(<UC06Visual id="i13-1" />)
    setField(/^δ$/, '1')
    expect(text(container)).toContain('δ² ≥ ε: fails already at c = 0')
    fireEvent.click(screen.getByRole('button', { name: '1/(1 + x²)' }))
    setField(/^ε$/, '2')
    expect(text(container)).toContain('exceeds the slider maximum')
    fireEvent.click(screen.getByRole('button', { name: /Set δ = guaranteed/ }))
    expect(text(container)).toContain('was set to 2.00')
  })
  it('i13-2 defaults and R = 5, n = 0', () => {
    const { container } = render(<UC06Visual id="i13-2" />)
    expect(text(container)).toContain('0.656805')
    expect(text(container)).toContain('0.122389')
    expect(text(container)).toContain('5.367')
    expect(text(container)).toContain('N6 =14')
    setField(/^R$/, '5')
    setField(/^Degree n$/, '0')
    expect(text(container)).toContain('742.066')
    setField(/^R$/, '0.5')
    setField(/^Degree n$/, '20')
    expect(text(container)).toContain('below the plot floor')
    expect(text(container)).not.toMatch(/NaN|Infinity|undefined/)
    fireEvent.click(screen.getByRole('button', { name: /Reset/ }))
    expect(text(container)).toContain('0.656805')
  })
})
