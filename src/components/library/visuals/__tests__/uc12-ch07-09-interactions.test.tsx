import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC12Visual from '../uc12'
import { VISUAL_IDS } from '../uc12-ids'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const type = (label: RegExp | string, value: string) => {
  const input = (screen.getAllByLabelText(label) as HTMLInputElement[]).find((i) => i.type === 'text')!
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const ids = [...VISUAL_IDS].filter((id) => /^[fi][789]-/.test(id))

describe('UC12 ch7–9 render', () => {
  it('covers all 20 ids', () => expect(ids).toHaveLength(20))
  it.each(ids)('%s renders a figure without NaN', (id) => {
    const { container } = render(<UC12Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    expect(container.querySelector('svg[role="img"], [role="img"]')).not.toBeNull()
    clean(container)
  })
})

describe('UC12 ch7 interactives', () => {
  it('i7-1 default readouts, N = 1, sigma = 0, presets, reset', () => {
    const { container } = render(<UC12Visual id="i7-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('8.0%')
    expect(t()).toContain('40.00')
    expect(t()).toContain('6.32%')
    expect(t()).toContain('68.4%')
    expect(t()).toContain('fully diversifiable')
    click(/Common factor/)
    expect(t()).not.toContain('fully diversifiable')
    click(/Independent/)
    type(/Assets N/, '1')
    expect(t()).toContain('0.0%')
    type(/Risk of each asset/, '5')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('68.4%')
  })
  it('i7-2 default readouts, f = 1 and the lecture preset', () => {
    const { container } = render(<UC12Visual id="i7-2" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('0.009639')
    expect(t()).toContain('3.043e-9')
    expect(t()).toContain('million')
    expect(t()).toContain('0.93%')
    type(/Step factor f/, '1')
    expect(t()).toContain('no uncertainty: both curves coincide')
    click(/Lecture example/)
    expect(t()).toContain('0.5000, 0.2500, 0.1375, 0.08495')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('0.009639')
  })
  it('i7-2 extreme parameters stay finite', () => {
    const { container } = render(<UC12Visual id="i7-2" />)
    type(/Starting rate r0/, '100')
    type(/Step factor f/, '2')
    type(/Horizon T/, '1000')
    clean(container)
  })
})

describe('UC12 ch8 interactives', () => {
  it('i8-1 defaults, draws, edges and reset', () => {
    const { container } = render(<UC12Visual id="i8-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('2.6245')
    expect(t()).toContain('0.0000')
    click('draw black')
    expect(t()).toContain('$1')
    click('draw red')
    click('draw red')
    expect(t()).toContain('−$1')
    type(/Black cards left/, '1')
    type(/Red cards left/, '2')
    expect(t()).toContain('indifferent: stopping and drawing are worth the same')
    type(/Black cards left/, '0')
    expect(t()).toContain('stop: only red cards left')
    expect((screen.getByRole('button', { name: 'draw black' }) as HTMLButtonElement).disabled).toBe(true)
    type(/Red cards left/, '0')
    expect(t()).toContain('deck empty: value 0')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('2.6245')
  })
  it('i8-2 bond and mortgage defaults, N = 3, sigma = 0', () => {
    const { container } = render(<UC12Visual id="i8-2" />)
    const t = () => container.textContent ?? ''
    for (const s of ['113.236', '95.529', '17.707', '225']) expect(t()).toContain(s)
    type(/Maturity N/, '3')
    expect(t()).toContain('102.373')
    expect(t()).toContain('exercised immediately')
    click(/Reset to defaults/)
    type(/Volatility/, '0')
    expect(t()).toContain('No uncertainty')
    clean(container)
    click('mortgage')
    for (const s of ['8.0586', '109.400', '95.550', '13.850']) expect(t()).toContain(s)
    clean(container)
  })
})

describe('UC12 ch9 interactives', () => {
  it('i9-1 default, refinance toggle, severe case', () => {
    const { container } = render(<UC12Visual id="i9-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('Pool loss L = 16.00%')
    expect(t()).toContain('f = 45.0%')
    expect(t()).toContain('f = 62.5%')
    click('Severe case')
    expect(t()).toContain('Pool loss L = 30.00%')
    expect(t()).toContain('f = 41.7%')
    click('Lecture stress case')
    fireEvent.click(screen.getAllByRole('button', { name: 'On' })[0])
    expect(t()).toContain('Pool loss L = 4.80%')
    expect(t()).toContain('AA first loses at never')
    type(/Severity/, '0')
    expect(t()).toContain('never (no losses at zero severity)')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('Pool loss L = 16.00%')
  })
  it('i9-2 root readouts, up, down, random path, back, reset', () => {
    const { container } = render(<UC12Visual id="i9-2" />)
    const t = () => container.textContent ?? ''
    for (const s of ['98.84', '120.59', '21.75', '6.0000%', '98.8374', '0.1704', '24.02', '74.82', '101.5352', '108.0000']) expect(t()).toContain(s)
    click('rates up')
    for (const s of ['7.3284%', '92.6525', '0.3700', '44.93', '47.72', '92.8291', '106.0557']) expect(t()).toContain(s)
    click('back one step')
    click('rates down')
    expect(t()).toContain('prepaid: position closed')
    expect((screen.getByRole('button', { name: 'rates up' }) as HTMLButtonElement).disabled).toBe(true)
    click('back one step')
    click('random path to the end')
    expect(t()).toMatch(/position closed/)
    expect(t()).toContain('0.00')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('continuing')
  })
  it('i9-2 sigma = 0 and immediate prepayment', () => {
    const { container } = render(<UC12Visual id="i9-2" />)
    const t = () => container.textContent ?? ''
    type(/Volatility/, '0')
    expect(t()).toContain('the homeowner prepays immediately')
    type(/Mortgage rate M/, '4')
    expect(t()).toContain('no rate risk: no long-bond hedge needed')
    clean(container)
    click(/Reset to defaults/)
    type(/Mortgage rate M/, '15')
    type(/Starting rate r0/, '1')
    expect(t()).toContain('the homeowner prepays immediately: nothing to hedge')
    expect((screen.getByRole('button', { name: 'rates up' }) as HTMLButtonElement).disabled).toBe(true)
    clean(container)
  })
})
