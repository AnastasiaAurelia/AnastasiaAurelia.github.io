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

const IDS = ['f7-1', 'f7-2', 'f7-3', 'i7-1', 'i7-2', 'f8-1', 'i8-1', 'f8-2', 'f8-3', 'i8-2', 'f8-4', 'f9-1', 'i9-1', 'f9-2', 'f9-3', 'f9-4', 'i9-2', 'f9-5']

describe('UC11 ch7–9 render', () => {
  it.each(IDS)('%s renders a figure with an accessible SVG and no NaN', (id) => {
    const { container } = render(<UC11Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    expect(container.querySelector('svg[role="img"], [role="img"]')).not.toBeNull()
    clean(container)
  })
})

describe('UC11 ch7 interactives', () => {
  it('i7-1 defaults, triangular bootstrap, invalid curve, reset', () => {
    const { container } = render(<UC11Visual id="i7-1" />)
    for (const s of ['0.961538', '0.843107', '4.4118%', '4.6238%', '2.763638', '4.3000%', '9,672,733', '11,883,644', '2,210,910', '27,217.78', '27,424.41']) expect(container.textContent).toContain(s)
    type(/Par rate S3/, '5.3')
    expect(container.textContent).toContain('0.961538')
    expect(container.textContent).toContain('0.920936')
    expect(container.textContent).not.toContain('0.881164')
    clean(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('0.881164')
  })
  it('i7-1 rejects an out-of-range typed value without clamping', () => {
    const { container } = render(<UC11Visual id="i7-1" />)
    type(/Par rate S2/, '12')
    expect(container.textContent).toContain('Allowed range: 0 to 10')
    expect(container.textContent).toContain('0.920936')
  })
  it('i7-2 defaults and the 4.90 % example', () => {
    const { container } = render(<UC11Visual id="i7-2" />)
    for (const s of ['98.2391', '4.4311', '4.6261', '0.04353', '24.79']) expect(container.textContent).toContain(s)
    type(/^Yield y/, '4.9')
    for (const s of ['96.0927', '96.0626', '96.0930', '0.0301']) expect(container.textContent).toContain(s)
    type(/^Yield y/, '0')
    expect(container.textContent).toContain('no discounting')
    clean(container)
  })
})

describe('UC11 ch8 interactives', () => {
  it('i8-1 defaults and edge states', () => {
    const { container } = render(<UC11Visual id="i8-1" />)
    for (const s of ['34.00', '9.00', '79.07%', '36.87°', '(0.8000, 0.6000)', '0.566', '3.78']) expect(container.textContent).toContain(s)
    type(/σ12/, '30')
    expect(container.textContent).toContain('Not a covariance matrix')
    clean(container)
    type(/σ12/, '0')
    type(/σ22/, '25')
    expect(container.textContent).toContain('PC1 is not defined')
    clean(container)
    type(/σ22/, '24')
    expect(container.textContent).toContain('nearly equal')
    click(/Reset to defaults/)
    expect(container.textContent).toContain('79.07%')
  })
  it('i8-1 singular matrix and standardise', () => {
    const { container } = render(<UC11Visual id="i8-1" />)
    type(/σ11/, '4')
    type(/σ22/, '9')
    type(/σ12/, '6')
    expect(container.textContent).toContain('∞ (data lie on a line)')
    expect(container.textContent).toContain('100.00%')
    clean(container)
    click(/^On$/)
    clean(container)
  })
  it('i8-2 defaults, no move, plot 2', () => {
    const { container } = render(<UC11Visual id="i8-2" />)
    for (const s of ['+1.09', '+3.90', '+3.70', '+3.11', '−0.20', '0.62, 0.00, 0.00']) expect(container.textContent).toContain(s)
    click(/^On$/)
    expect(container.textContent).toContain('2 January 2001')
    type(/PC1 score/, '0')
    expect(container.textContent).toContain('No move')
    clean(container)
    type(/PC1 score/, '60')
    expect(container.textContent).toContain('Allowed range: −50 to 50')
  })
})

describe('UC11 ch9 interactives', () => {
  it('i9-1 defaults, kink at 10, flat stretch', () => {
    const { container } = render(<UC11Visual id="i9-1" />)
    for (const s of ['21.50', '−1.5', '4.50']) expect(container.textContent).toContain(s)
    type(/Threshold α/, '10')
    expect(container.textContent).toContain('slope jumps from −0.5 to 0.0')
    type(/Threshold α/, '12')
    expect(container.textContent).toContain('Flat: every α here gives the minimum')
    clean(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('21.50')
  })
  it('i9-2 defaults, optimum at 7, reset', () => {
    const { container } = render(<UC11Visual id="i9-2" />)
    for (const s of ['22.0', '(3.0, 12.0, 7.0)', '(−4, 9, −5)']) expect(container.textContent).toContain(s)
    type(/Trade moved/, '7')
    expect(container.textContent).toContain('Optimum reached')
    expect(container.textContent).toContain('no trade')
    clean(container)
    click(/Reset to defaults/)
    expect(container.textContent).not.toContain('Optimum reached')
  })
})
