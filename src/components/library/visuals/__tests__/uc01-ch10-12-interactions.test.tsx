import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import UC01Visual from '../uc01'
import { VISUAL_IDS } from '../uc01-ids'

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const NEW = ['f10-1', 'f10-2', 'f10-3', 'f10-4', 'i10-1', 'f11-1', 'i11-1', 'f11-2', 'f11-3', 'f11-4', 'f11-5', 'f12-1', 'f12-2', 'f12-3', 'i12-1', 'i12-2', 'f12-4']

describe('UC01 ch10–12 render smoke', () => {
  it.each(NEW)('%s is registered and renders real numbers inside a captioned figure', (id) => {
    expect(VISUAL_IDS).toContain(id)
    const { container } = render(<UC01Visual id={id} />)
    expect(container.querySelector('svg')).not.toBeNull()
    expect(container.querySelector('figure')).not.toBeNull()
    clean(container)
  })

  it('f10-1 sums the six terms to 37', () => {
    const { container } = render(<UC01Visual id="f10-1" />)
    expect(container.textContent).toContain('Sum: 40 − 4 − 5 + 0 + 6 − 0 = 37 = det A')
  })

  it('i10-1 default, presets and toggles', () => {
    const { container } = render(<UC01Visual id="i10-1" />)
    expect(container.textContent).toContain('3.00·2.00 − 1.00·1.00 = 5.00')
    expect(container.textContent).toContain('Orientation: counterclockwise (det > 0)')
    expect(container.textContent).toContain('Turn from a1 to a2: 45.0°')
    click('Swap columns')
    expect(container.textContent).toContain('= −5.00')
    expect(container.textContent).toContain('clockwise (det < 0)')
    expect(container.textContent).toContain('Turn from a1 to a2: −45.0°')
    click('Parallel')
    expect(container.textContent).toContain('A is singular')
    expect(container.textContent).toContain('det A = p·s − r·q = 2.00·2.00 − 4.00·1.00 = 0.00')
    click('Section 10.10 example')
    expect(container.textContent).toContain('row parallelogram area = 6.00')
    fireEvent.click(screen.getByRole('button', { name: 'On', pressed: false }))
    clean(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('= 5.00')
    expect(container.textContent).not.toContain('row parallelogram area')
  })

  it('i11-1 default readouts, jump, presets', () => {
    const { container } = render(<UC01Visual id="i11-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('x = (1.000, 0.000), Ax = (4.000, 2.000), |Ax| = 4.472')
    expect(t()).toContain('Angle from x to Ax: 26.6°')
    expect(t()).toContain('trace T = 7.00, det D = 10.00, T² − 4D = 9.00')
    expect(t()).toContain('two real eigenvalues: λ1 = 5.00, λ2 = 2.00')
    expect(t()).toContain('eigen-directions: 45.0° and 116.6°')
    expect(t()).toContain('not an eigenvector: Ax turns x by 26.6°')
    expect(t()).toContain('λ1 + λ2 = 7.00 = T, λ1·λ2 = 10.00 = D')
    click(/Jump to next eigenvector/)
    expect(t()).toContain('Ax is parallel to x: λ ≈ 5.00')
    expect(t()).toContain('Angle from x to Ax: 0.0°')
    click('Rotation 90°')
    expect(t()).toContain('complex eigenvalues: every real direction turns')
    expect(t()).toContain('complex pair λ = 0.00 ± 1.00i, |λ| = 1.00')
    expect(screen.getByRole('button', { name: /Jump to next eigenvector/ })).toHaveProperty('disabled', true)
    click('Repeated eigenvalue 3')
    expect(t()).toContain('A is not diagonalizable')
    click('3I')
    expect(t()).toContain('every direction is an eigenvector (A = λI)')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('two real eigenvalues: λ1 = 5.00, λ2 = 2.00')
  })

  it('i11-1 keeps the last valid entry and explains an invalid one', () => {
    const { container } = render(<UC01Visual id="i11-1" />)
    const cell = screen.getByLabelText('A row 1, column 1')
    fireEvent.change(cell, { target: { value: 'abc' } })
    fireEvent.blur(cell)
    expect(container.textContent).toContain('enter a number between −5 and 5')
    expect((screen.getByLabelText('A row 1, column 1') as HTMLInputElement).value).toBe('4')
    fireEvent.change(cell, { target: { value: '9' } })
    fireEvent.blur(cell)
    expect(container.textContent).toContain('enter a number between −5 and 5')
    expect(container.textContent).toContain('trace T = 7.00')
  })

  it('i12-1 default readouts and presets', () => {
    const { container } = render(<UC01Visual id="i12-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('T = −2.00, D = 5.00, T² − 4D = −16.00')
    expect(t()).toContain('eigenvalues: −1.00 ± 2.00i')
    expect(t()).toContain('stable spiral, counterclockwise')
    expect(t()).toContain('stable (T < 0 and D > 0)')
    expect(t()).toContain('u(t_end) from the first starting point = (0.006, −0.004)')
    click('Saddle (Lecture 23)')
    expect(t()).toContain('saddle: unstable')
    expect(t()).toContain('not stable')
    expect(t()).toContain('u(t_end) from the first starting point = (0.000, 0.000)') // (3, 0) lies on the stable line
    click('Unstable spiral')
    expect(t()).toContain('unstable spiral, counterclockwise')
    expect(t()).toContain('left the window')
    click('Compartments (WE 12.1)')
    expect(t()).toContain('line of steady states')
    click('Repeated eigenvalue (Exercise 9)')
    expect(t()).toContain('λ = −2.00 (twice)')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('stable spiral, counterclockwise')
  })

  it('i12-2 defaults, step, back, run and edge states', () => {
    vi.useFakeTimers()
    const { container } = render(<UC01Visual id="i12-2" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('u_k = (1000.0, 0.0), total = 1000.0')
    expect(t()).toContain('λ2 = 1 − p − q = 0.75')
    expect(t()).toContain('steady state = (600.0, 400.0)')
    click('Step')
    expect(t()).toContain('u_k = (900.0, 100.0)')
    expect(t()).toContain('ratio to previous step = 0.75')
    click('Step')
    expect(t()).toContain('u_k = (825.0, 175.0)')
    click('Back')
    click('Back')
    expect(t()).toContain('k = 0')
    expect(screen.getByRole('button', { name: 'Back' })).toHaveProperty('disabled', true)
    click('Run')
    act(() => {
      vi.advanceTimersByTime(250 * 3)
    })
    expect(t()).toContain('k = 3')
    click('Pause')
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(t()).toContain('k = 3')
    click('Run')
    act(() => {
      vi.advanceTimersByTime(250 * 60)
    })
    expect(t()).toContain('k = 40')
    expect(screen.getByRole('button', { name: 'Run' })).toHaveProperty('disabled', true)
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('k = 0')
  })

  it('i12-2 edge statuses via the p, q fields', () => {
    const { container } = render(<UC01Visual id="i12-2" />)
    const t = () => container.textContent ?? ''
    const set = (label: RegExp, v: string) => {
      const f = screen.getByRole('textbox', { name: label })
      fireEvent.change(f, { target: { value: v } })
      fireEvent.blur(f)
    }
    set(/^p \(fraction leaving state 1/, '0')
    set(/^q \(fraction leaving state 2/, '0')
    expect(t()).toContain('nobody moves: every split is a steady state')
    expect(t()).not.toContain('steady state = (')
    clean(container)
    set(/^p \(fraction leaving state 1/, '1')
    set(/^q \(fraction leaving state 2/, '1')
    expect(t()).toContain('the states swap every step: no limit unless the split is (500, 500)')
    set(/^p \(fraction leaving state 1/, '0.3')
    set(/^q \(fraction leaving state 2/, '0.7')
    expect(t()).toContain('steady state reached after one step')
    clean(container)
  })
})
