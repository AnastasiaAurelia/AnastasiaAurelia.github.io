import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import UC02Visual from '../uc02'
import { VISUAL_IDS } from '../uc02-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

const IDS = ['f7-1', 'i7-1', 'f7-2', 'f7-3', 'i7-2', 'f7-4', 'f7-5', 'f8-1', 'f8-2', 'i8-1', 'f8-3', 'f8-4', 'i8-2', 'f8-5', 'f9-1', 'f9-2', 'i9-1', 'f9-4', 'i9-2', 'f9-3']

describe('UC02 ch7–9 — every id is registered and renders real numbers', () => {
  it('ids are in VISUAL_IDS', () => {
    for (const id of IDS) expect(VISUAL_IDS as readonly string[]).toContain(id)
  })
  for (const id of IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC02Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      noBad(container)
    })
  }
})

describe('UC02 ch7–9 — interactive defaults and edge cases', () => {
  it('i7-1 defaults, nonlinear mode, constant Y', () => {
    const { container } = render(<UC02Visual id="i7-1" />)
    expect(container.textContent).toContain('0.707')
    expect(container.textContent).toContain('2.000')
    click(/nonlinear/)
    expect(container.textContent).toContain('3.000')
    noBad(container)
    setField(/beta/, '0')
    setField(/s \(noise/, '0')
    expect(container.textContent).toContain('rho not defined: Y is constant (sd 0)')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('0.707')
    setField(/s \(noise/, '0')
    expect(container.textContent).toContain('1.000')
  })
  it('i7-2 defaults and edge states', () => {
    const { container } = render(<UC02Visual id="i7-2" />)
    for (const t of ['74.00', '40.00', '60.00', '100.00', '10.00', '60.0%']) expect(container.textContent).toContain(t)
    setField(/^p \(share/, '1')
    expect(container.textContent).toContain('only one section: all variance is within')
    setField(/σ₁/, '0')
    expect(container.textContent).toContain('a section with sd 0 is a point mass')
    expect(container.textContent).toContain('share between: not defined (no variability)')
    noBad(container)
  })
  it('i8-1 defaults, coarse slots, resample', () => {
    const { container } = render(<UC02Visual id="i8-1" />)
    for (const t of ['0.2000', '0.1074', '0.1353', '0.0522', '0.1620']) expect(container.textContent).toContain(t)
    click(/^1000$/)
    expect(container.textContent).toContain('0.0005')
    expect(container.textContent).toContain('0.0020')
    click(/^5$/)
    setField(/μ = λτ/, '8')
    expect(container.textContent).toContain('Slots too coarse: p = μ/n exceeds 1. Increase n.')
    noBad(container)
    click(/Resample/)
    click(/Reset/)
    expect(container.textContent).toContain('0.0522')
  })
  it('i8-2 defaults and distributions', () => {
    const { container } = render(<UC02Visual id="i8-2" />)
    expect(container.textContent).toContain('7.50')
    expect(container.textContent).toContain('8.33')
    expect(container.textContent).toContain('4.17')
    expect(container.textContent).toContain('0.667')
    click(/^fixed$/)
    expect(container.textContent).toContain('No bias: every gap has the same length.')
    click(/^exponential$/)
    setField(/Mean gap/, '10')
    expect(container.textContent).toContain('20.00')
    noBad(container)
    click(/Resample/)
    click(/Reset/)
    expect(container.textContent).toContain('8.33')
  })
  it('i9-1 weather defaults, presets, row overflow, custom start', () => {
    const { container } = render(<UC02Visual id="i9-1" />)
    expect(container.textContent).toContain('0.4004, 0.2002, 0.3994')
    expect(container.textContent).toContain('0.4000, 0.2000, 0.4000')
    expect(container.textContent).toContain('0.000586')
    expect(container.textContent).toContain('one recurrent class {1, 2, 3}, aperiodic; no transient states')
    click(/^periodic$/)
    expect(container.textContent).toContain('periodic class (period 2): P(X_n = j) oscillates')
    click(/two recurrent classes/)
    expect(container.textContent).toContain('balance equations have infinitely many solutions')
    click(/start in 2/)
    expect(container.textContent).toContain('0.4611, 0.0778, 0.4611')
    click(/weather/)
    setField(/p₁₂/, '0.9')
    expect(container.textContent).toContain('Row 1: probabilities exceed 1 — reduce an entry')
    noBad(container)
    click(/custom/)
    setField(/weight of state 1/, '0')
    expect(container.textContent).toContain('enter a non-zero initial distribution')
    click(/Reset/)
    expect(container.textContent).toContain('0.4004, 0.2002, 0.3994')
    expect(container.textContent).not.toContain('exceed 1')
  })
  it('i9-1 Play advances the step', () => {
    vi.useFakeTimers()
    try {
      const { container } = render(<UC02Visual id="i9-1" />)
      click(/^Play$/)
      act(() => {
        vi.advanceTimersByTime(1300)
      })
      expect(container.textContent).toContain('step n = 7')
      click(/^Pause$/)
    } finally {
      vi.useRealTimers()
    }
  })
  it('i9-2 defaults, 400-line limit, heavy blocking', () => {
    const { container } = render(<UC02Visual id="i9-2" />)
    for (const t of ['8.00', '0.1217 = 12.17%', '7.03', '0.8783', '15 lines (0.91%)', '7.0 lines = 2.47 √a']) expect(container.textContent).toContain(t)
    setField(/λ \(call/, '40')
    setField(/mean call duration/, '10')
    setField(/target blocking/, '0.1')
    expect(container.textContent).toContain('more than 400 lines needed')
    expect(container.textContent).toContain('fewer lines than the average load: heavy blocking')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('15 lines (0.91%)')
  })
})
