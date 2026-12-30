import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC19Visual from '../uc19'
import { VISUAL_IDS } from '../uc19-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const has = (c: HTMLElement, ...t: string[]) => t.forEach((s) => expect(c.textContent).toContain(s))

const NEW_IDS = VISUAL_IDS.filter((id) => /^[fi][456]-/.test(id))

describe('UC19 chapters 4–6 — every id renders', () => {
  it('lists 18 new ids', () => expect(NEW_IDS.length).toBe(18))
  it.each(NEW_IDS)('%s', (id) => {
    const { container } = render(<UC19Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    expect(container.querySelector('svg[role="img"]')).not.toBeNull()
    noBad(container)
  })
})

describe('UC19 ch4 interactives', () => {
  it('i4-1 defaults, wine preset (off chart), uncorrelated preset, rho = 0, reset', () => {
    const { container } = render(<UC19Visual id="i4-1" />)
    has(container, '0.7500', '1.7500', 'upward bias', '75.0 %')
    click(/Wine/)
    has(container, 'off the chart', '−0.0158', '−0.0027')
    noBad(container)
    click(/Uncorrelated/)
    has(container, 'no bias')
    setField(/ρ, true effect/, '0')
    has(container, 'relative bias not defined (ρ = 0)')
    noBad(container)
    click(/Reset/)
    has(container, '1.7500')
  })
  it('i4-1 rejects out-of-range input', () => {
    const { container } = render(<UC19Visual id="i4-1" />)
    setField(/γ, effect/, '9')
    has(container, 'must be between')
    has(container, '0.7500')
    setField(/δ, omitted/, '2')
    has(container, 'Enter a value between -1 and 1')
  })
  it('i4-2 defaults, no-comparison groups, undefined states', () => {
    const { container } = render(<UC19Visual id="i4-2" />)
    has(container, '12.3725', '2.1429', '0.4286', '0.5714')
    setField(/Group 1 treated share/, '1')
    has(container, 'no comparison')
    noBad(container)
    setField(/Group 2 treated share/, '0')
    has(container, 'the controlled estimate is not defined')
    noBad(container)
    click(/Reset/)
    has(container, '2.1429')
  })
})

describe('UC19 ch5 interactives', () => {
  it('i5-1 defaults, parallel refit, centring toggle, reset', () => {
    const { container } = render(<UC19Visual id="i5-1" />)
    has(container, '0.00504', '1.0', '-2.8'.replace('-', '−'), '0.314')
    click(/Parallel lines/)
    has(container, 'Crossing point: none (parallel lines)')
    noBad(container)
    click(/Snap to least squares/)
    has(container, '0.00504')
    click(/Centre X/)
    expect(screen.getByRole('button', { name: /Centre X/ }).getAttribute('aria-pressed')).toBe('true')
    click(/Reset/)
    has(container, 'Crossing point: −2.8 (outside the data range)')
  })
  it('i5-2 defaults, presets, errors keep the last valid result', () => {
    const { container } = render(<UC19Visual id="i5-2" />)
    has(container, '142.6', '5.143', 'Reject at 5%', '97.94')
    click(/Test A/)
    has(container, '24.4')
    click(/Union test/)
    has(container, '5.47')
    setField(/SSR_r/, 'abc')
    has(container, 'Enter a number', '5.47')
    noBad(container)
    click(/Reset/)
    has(container, '142.6')
  })
  it('i5-2 worded edge cases', () => {
    const { container } = render(<UC19Visual id="i5-2" />)
    setField(/SSR_r/, '0.001')
    has(container, 'SSR_r must be at least SSR_ur')
    expect(container.textContent).not.toContain('Reject at 5%')
    click(/Reset/)
    setField(/q \(/, '5')
    has(container, 'q cannot exceed K')
    click(/Reset/)
    setField(/n \(/, '4')
    has(container, 'Not enough observations')
    noBad(container)
  })
})

describe('UC19 ch6 interactives', () => {
  it('i6-1 defaults, common trends status, reset', () => {
    const { container } = render(<UC19Visual id="i6-1" />)
    has(container, '3.0', '0.5', 'Common trends fails: DD is off by 0.5.', '−1.0')
    setField(/Differential trend/, '0')
    has(container, 'Common trends holds: DD equals the true effect.')
    noBad(container)
    click(/Reset/)
    has(container, 'Common trends fails')
  })
  it('i6-2 defaults, P = 3 note, differential trend moves only the naive estimate', () => {
    const { container } = render(<UC19Visual id="i6-2" />)
    has(container, '−10.0, −9.0, −8.0, −5.0, −4.0, −3.0', '1.00', '5.00', '2.00')
    setField(/Differential trend s/, '0')
    has(container, '2.00')
    setField(/Policy start period/, '3')
    has(container, 'Only 2 pre-periods')
    noBad(container)
    click(/Reset/)
    has(container, '5.00')
  })
})
