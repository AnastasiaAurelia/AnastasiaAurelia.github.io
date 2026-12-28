import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC05Visual from '../uc05'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent ?? '').not.toMatch(/NaN|Infinity/)
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const text = (c: HTMLElement) => c.textContent ?? ''

describe('UC05 ch4 interactives', () => {
  it('i4-1 defaults reproduce the readouts and Reset restores them', () => {
    const { container } = render(<UC05Visual id="i4-1" />)
    const t = text(container)
    for (const s of ['0.4066', '−0.2832', '0.3904', '0.1136', '3.1416', '0.3897']) expect(t).toContain(s)
    setField(/^b \(turning rate\)/, '0')
    noBad(container)
    setField(/^a \(growth rate\)/, '1')
    noBad(container)
    fireEvent.click(screen.getByRole('button', { name: /Reset/ }))
    expect(text(container)).toContain('0.4066')
  })
  it('i4-2 defaults reproduce A, φ, τ, P and the formula line; the zero function is worded', () => {
    const { container } = render(<UC05Visual id="i4-2" />)
    const t = text(container)
    for (const s of ['5.0000', '0.9273', '53.13', '0.4636', '3.1416', '3.0 cos(2.0 t) + 4.0 sin(2.0 t) = 5.0000 cos(2.0 t − 0.9273)']) expect(t).toContain(s)
    setField(/^a \(cosine coefficient\)/, '0')
    setField(/^b \(sine coefficient\)/, '0')
    noBad(container)
    expect(text(container)).toContain('zero function')
  })
})

describe('UC05 ch5 interactives', () => {
  it('i5-1 defaults: g 0.7071, φ 0.7854 (45.00°), lag 0.3927, kH 0.5000 − 0.5000i; extreme parameters stay finite', () => {
    const { container } = render(<UC05Visual id="i5-1" />)
    const t = text(container)
    for (const s of ['0.7071', '0.7854', '45.00', '0.3927']) expect(t).toContain(s)
    expect(t).toMatch(/0\.5000\s*[−-]\s*0\.5000i/)
    noBad(container)
    setField(/^k/, '0.1')
    setField(/^ω|angular|frequency/i, '0.1')
    noBad(container)
  })
  it('i5-2 renders at the defaults without NaN', () => {
    const { container } = render(<UC05Visual id="i5-2" />)
    noBad(container)
    expect(text(container)).toMatch(/3\.01|45/)
  })
})

describe('UC05 ch6 interactives', () => {
  it('i6-1 defaults: critical points 0 and 1, 5 types; a = 0.25 semistable with 3 types; a = 0.3 none with 1 type', () => {
    const { container } = render(<UC05Visual id="i6-1" />)
    expect(text(container)).toContain('5')
    expect(text(container)).toMatch(/0\.000.*unstable/)
    setField(/^Parameter a/, '0.25')
    expect(text(container)).toContain('semistable')
    expect(text(container)).toContain('0.500')
    setField(/^Parameter a/, '0.3')
    expect(text(container)).toContain('No critical points')
    noBad(container)
  })
  it('i6-1: every equation renders without NaN, Clear and Reset work', () => {
    const { container } = render(<UC05Visual id="i6-1" />)
    const select = screen.getByRole('combobox', { name: /Equation/ })
    for (const v of ['2', '3', '4', '5', '1']) {
      fireEvent.change(select, { target: { value: v } })
      noBad(container)
    }
    fireEvent.click(screen.getByRole('button', { name: /Add solution/ }))
    fireEvent.click(screen.getByRole('button', { name: /Clear/ }))
    fireEvent.click(screen.getByRole('button', { name: /Reset/ }))
    noBad(container)
  })
  it('i6-2 defaults: exact 0.0292, linear 0.0303, error 3.9%; b = 0 is the equilibrium', () => {
    const { container } = render(<UC05Visual id="i6-2" />)
    for (const s of ['0.0292', '0.0303', '3.9%']) expect(text(container)).toContain(s)
    setField(/^Initial deviation/, '0')
    expect(text(container)).toContain('equilibrium')
    noBad(container)
  })
})
