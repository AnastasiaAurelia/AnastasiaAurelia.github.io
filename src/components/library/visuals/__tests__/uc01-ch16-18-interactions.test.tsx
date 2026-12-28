import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import UC01Visual from '../uc01'
import { VISUAL_IDS } from '../uc01-ids'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const IDS = ['f16-1', 'f16-2', 'i16-1', 'f16-3', 'i16-2', 'f17-1', 'f17-2', 'i17-1', 'f17-3', 'f17-4', 'i17-2', 'f17-5', 'f18-1', 'f18-2', 'f18-3', 'i18-1', 'f18-4']

describe('UC01 ch16–18 render smoke', () => {
  it.each(IDS)('%s is registered and renders real numbers inside a captioned figure', (id) => {
    expect(VISUAL_IDS).toContain(id)
    const { container } = render(<UC01Visual id={id} />)
    expect(container.querySelector('svg')).not.toBeNull()
    expect(container.querySelector('figure')).not.toBeNull()
    clean(container)
  })

  it('i16-1 default readouts and preset edge cases', () => {
    const { container } = render(<UC01Visual id="i16-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('σ1 = 10.000, σ2 = 5.000')
    expect(t()).toContain('v1 = (0.894, −0.447), v2 = (0.447, 0.894)')
    expect(t()).toContain('u1 = (0.447, −0.894), u2 = (0.894, 0.447)')
    expect(t()).toContain('det A = 50.000; σ1σ2 = 50.000')
    expect(t()).toContain('6.000 ± 3.742i')
    expect(t()).toContain('probe x = (1.000, 0.000), Ax = (6.000, −7.000), ‖Ax‖ = 9.220')
    expect(t()).toContain('σ2 ≤ ‖Ax‖ ≤ σ1 ✓')
    click('Rank one')
    expect(t()).toContain('Rank one: the circle collapses to a segment')
    expect(t()).toContain('not invertible')
    click('Rotation 90°')
    expect(t()).toContain('σ1 = σ2')
    click('Lecture 29')
    expect(t()).toContain('σ1 = 5.657, σ2 = 4.243')
    click(/Reset to defaults/)
    expect(t()).toContain('σ1 = 10.000')
    clean(container)
  })

  it('i16-2 default readouts and exact reconstruction', () => {
    const { container } = render(<UC01Visual id="i16-2" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('relative error e(k) = 21.3%')
    expect(t()).toContain('energy captured 1 − e(k)² = 95.5%')
    expect(t()).toContain('storage 65k = 195 numbers of 1024 (19.0%)')
    expect(t()).toContain('σ_k = 2.7431')
    const field = screen.getAllByRole('textbox')[0] as HTMLInputElement
    fireEvent.change(field, { target: { value: '8' } })
    fireEvent.blur(field)
    expect(t()).toContain('k ≥ rank 8')
    expect(t()).toContain('relative error e(k) = 0.0%')
    fireEvent.change(field, { target: { value: '16' } })
    fireEvent.blur(field)
    expect(t()).toContain('more storage than the image itself')
    clean(container)
  })

  it('i17-1 default, eigenvector basis, shear and degenerate basis', () => {
    const { container } = render(<UC01Visual id="i17-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('trace B = 1.000, det B = −6.000')
    expect(t()).toContain('c = M⁻¹x = (3, 1)')
    expect(t()).toContain('Bc = (5, 9)')
    click('Eigenvector basis')
    expect(t()).toContain('det M = −5.000')
    expect(t()).toContain('c = M⁻¹x = (2.2, 0.4)')
    expect(t()).toContain('Bc = (6.6, −0.8)')
    click(/P4/)
    expect(t()).toContain('No basis of eigenvectors exists for this matrix.')
    expect((screen.getByRole('button', { name: 'Eigenvector basis' }) as HTMLButtonElement).disabled).toBe(true)
    click(/Reset to defaults/)
    expect(t()).toContain('Bc = (5, 9)')
    clean(container)
  })

  it('i17-2 default readouts, Haar vs pixels', () => {
    const { container } = render(<UC01Visual id="i17-2" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('kept indices (1-based): 1, 2, 4, 7')
    expect(t()).toContain('squared error = 288.75')
    expect(t()).toContain('0.0295 (2.95%)')
    expect(t()).toContain('energy kept = 99.913%')
    expect(t()).toContain('16 : 4 = 4.0')
    click('Pixels')
    expect(t()).toContain('squared error = 175042.00')
    expect(t()).toContain('0.7267')
    click(/Reset to defaults/)
    expect(t()).toContain('squared error = 288.75')
    clean(container)
  })

  it('i18-1 default, presets and zero matrix', () => {
    const { container } = render(<UC01Visual id="i18-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('rank r = 1')
    expect(t()).toContain('σ1 = 3.1623, σ2 = 0.0000')
    expect(t()).toContain('x_r = (1.000, 2.000), x_n = (2.000, −1.000)')
    expect(t()).toContain('Ax = (5.000, 5.000)')
    expect(t()).toContain('A⁺Ax = (1.000, 2.000)')
    expect(t()).toContain('treated as zero (below tolerance)')
    click('Invertible')
    expect(t()).toContain('rank 2: A is invertible, A+ = A^{-1}, no nullspace')
    expect(t()).toContain('x_n = (0.000, 0.000)')
    click('Zero matrix')
    expect(t()).toContain('rank 0: A destroys every vector; A+ = 0')
    expect(t()).toContain('x_r = (0.000, 0.000), x_n = (3.000, 1.000)')
    clean(container)
  })
})
