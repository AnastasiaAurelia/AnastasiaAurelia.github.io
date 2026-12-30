import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC11Visual from '../uc11'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const type = (label: RegExp | string, value: string) => {
  const input = (screen.getAllByLabelText(label) as HTMLInputElement[]).find((i) => i.type === 'text')!
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

const IDS = ['f4-1', 'f4-2', 'f4-3', 'i4-1', 'f4-4', 'i4-2', 'f5-1', 'i5-1', 'f5-2', 'f5-3', 'i5-2', 'f5-4', 'f6-1', 'f6-2', 'f6-3', 'i6-2', 'f6-4', 'i6-1', 'f6-5']

describe('UC11 ch4–6 render', () => {
  it.each(IDS)('%s renders a figure with an accessible SVG and no NaN', (id) => {
    const { container } = render(<UC11Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    expect(container.querySelector('svg[role="img"]')).not.toBeNull()
    clean(container)
  })
})

describe('UC11 ch4 interactives', () => {
  it('i4-1 defaults, far-out-of-the-money note, overlay, reset', () => {
    const { container } = render(<UC11Visual id="i4-1" />)
    for (const s of ['1.221403', '1.040811', '1.323130', '0.551145', '1.3219', '6.2600', '0.303744', '0.146081']) expect(container.textContent).toContain(s)
    expect(container.textContent).not.toContain('0.142666')
    click(/^On$/)
    expect(container.textContent).toContain('0.142666')
    expect(container.textContent).toContain('0.008182')
    clean(container)
    type(/Strike K/, '5')
    type(/Log-volatility/, '0.05')
    type(/Log-mean/, '-0.5')
    expect(container.textContent).toContain('strike far out of the money')
    clean(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('0.146081')
    expect(container.textContent).not.toContain('far out of the money')
  })
  it('i4-2 Exponential n = 10, Bernoulli switch sets n = 20, few-trials note', () => {
    const { container } = render(<UC11Visual id="i4-2" />)
    for (const s of ['0.844642', '0.841345', '0.632456', '0.600000']) expect(container.textContent).toContain(s)
    click(/Bernoulli\(p\)/)
    expect(container.textContent).toContain('0.886669')
    expect(container.textContent).toContain('few effective trials')
    clean(container)
    click(/^n = 100$/)
    clean(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('0.844642')
  })
})

describe('UC11 ch5 interactives', () => {
  it('i5-1 defaults, invalid p + q, zero drift, reset', () => {
    const { container } = render(<UC11Visual id="i5-1" />)
    for (const s of ['0.100', '0.9900', '100.00', '31.46', '396', '0.9993']) expect(container.textContent).toContain(s)
    type(/Up-probability p/, '0.8')
    expect(container.textContent).toContain('p + q must not exceed 1')
    clean(container)
    type(/Up-probability p/, '0.3')
    type(/Down-probability q/, '0.3')
    expect(container.textContent).toContain('∞ (no drift)')
    expect(container.textContent).toContain('minus the probability of S_N = 0')
    clean(container)
    type(/Up-probability p/, '0')
    type(/Down-probability q/, '0')
    expect(container.textContent).toContain('All steps are zero')
    clean(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('396')
  })
  it('i5-2 defaults and reference values', () => {
    const { container } = render(<UC11Visual id="i5-2" />)
    for (const s of ['0.7500', '0.2500', '75.0']) expect(container.textContent).toContain(s)
    type(/Probability of winning each bet/, '0.47')
    expect(container.textContent).toContain('0.5035')
    expect(container.textContent).toContain('82.2')
    expect(container.textContent).toContain('1.1277')
    clean(container)
    type(/Upper barrier A/, '3.5')
    expect(container.textContent).toContain('A and B must be whole numbers ≥ 1')
    click(/Reset to defaults/)
    expect(container.textContent).toContain('0.7500')
  })
})

describe('UC11 ch6 interactives', () => {
  it('i6-2 defaults, split edge cases, restore', () => {
    const { container } = render(<UC11Visual id="i6-2" />)
    for (const s of ['14.449', '0.0148', '-0.5000'.replace('-', '−'), '8.8571', 'reject no change']) expect(container.textContent).toContain(s)
    type(/Split n_A/, '2')
    expect(container.textContent).toContain('A period with 2 points is fitted exactly')
    clean(container)
    click(/Restore Worked example 6.6/)
    expect(container.textContent).toContain('14.449')
    expect(container.textContent).not.toContain('A period with 2 points')
  })
  it('i6-2 points are keyboard-draggable', () => {
    const { container } = render(<UC11Visual id="i6-2" />)
    const handle = screen.getByRole('slider', { name: /Point 8/ })
    fireEvent.keyDown(handle, { key: 'ArrowUp' })
    expect(handle.getAttribute('aria-valuetext')).toBe('(4.00, 7.10)')
    clean(container)
  })
  it('i6-1 defaults, Fourier, constant-only', () => {
    const { container } = render(<UC11Visual id="i6-1" />)
    for (const s of ['1.19117', '0.8989', '0.8951', '0.1220', '164.91']) expect(container.textContent).toContain(s)
    click(/^Fourier$/)
    for (const s of ['0.37962', '0.9678', '0.9661', '0.0693', '113.68', '0.4954']) expect(container.textContent).toContain(s)
    type(/Fourier cycles K/, '0')
    expect(container.textContent).toContain('no previous model')
    clean(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('1.19117')
  })
})
