import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC11Visual from '../uc11'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent ?? '').not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const type = (label: RegExp | string, value: string) => {
  const input = (screen.getAllByLabelText(label) as HTMLInputElement[]).find((i) => i.type === 'text')!
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

const IDS = ['f13-1', 'f13-2', 'i13-1', 'f13-3', 'f13-4', 'f13-5', 'i13-2', 'f14-1', 'f14-2', 'i14-1', 'f14-3', 'i15-1', 'f15-1', 'f15-2', 'i15-2', 'f15-3', 'f15-4']

describe('UC11 ch13–15 render', () => {
  it.each(IDS)('%s renders a figure with an accessible graphic and no NaN', (id) => {
    const { container } = render(<UC11Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    expect(container.querySelector('svg[role="img"], [role="img"], [role="group"][aria-label]')).not.toBeNull()
    clean(container)
  })
})

describe('UC11 ch13 interactives', () => {
  it('i13-1 defaults, ratio, new paths and reset', () => {
    const { container } = render(<UC11Visual id="i13-1" />)
    for (const s of ['0.3173', '0.1587', '0.3085', 'beyond the course']) expect(container.textContent).toContain(s)
    type(/^Barrier x/, '3')
    type(/^Horizon t/, '0.1')
    type(/^Paths P/, '100')
    expect(container.textContent).toMatch(/no path ended above x; increase P or lower x/)
    clean(container)
    click(/New paths/)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('0.3173')
  })
  it('i13-1 refuses n·P above 2·10⁷ and keeps the last valid result', () => {
    const { container } = render(<UC11Visual id="i13-1" />)
    type(/^Grid steps n/, '10000')
    type(/^Paths P/, '10000')
    expect(container.textContent).toContain('Too many steps × paths; reduce n or P')
    clean(container)
  })
  it('i13-2 defaults, toggle, thinning, reset', () => {
    const { container } = render(<UC11Visual id="i13-2" />)
    for (const s of ['0.1414', '7.979']) expect(container.textContent).toContain(s)
    expect(container.textContent).not.toContain('0.013333')
    click('On')
    expect(container.textContent).toContain('0.013333')
    type(/^Steps n/, '20000')
    expect(container.textContent).toContain('path display thinned')
    clean(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('0.1414')
  })
})

describe('UC11 ch14 interactive', () => {
  it('i14-1 defaults and the correlated check', () => {
    const { container } = render(<UC11Visual id="i14-1" />)
    for (const s of ['12.289', '61.446', '11.88%', '423.5%', '0.0280', '34.58%', '0.3435', 'none', '1.82%', 'independent (binomial)']) expect(container.textContent).toContain(s)
    click(/Set ρ = 1\/21/)
    for (const s of ['0.1207', '0.1285', '30.24%', 'beta-binomial with a = 1.000, b = 19.000']) expect(container.textContent).toContain(s)
    clean(container)
    type(/^Number of projects/, '1')
    expect(container.textContent).toContain('N = 1: correlation has no effect')
    click(/Reset to defaults/)
    expect(container.textContent).toContain('34.58%')
  })
})

describe('UC11 ch15 interactives', () => {
  it('i15-1 defaults and edge states', () => {
    const { container } = render(<UC11Visual id="i15-1" />)
    for (const s of ['0.2324', '0.2115', '21 days', '11.2 days', '+1.14e−4', '+1.44e−4']) expect(container.textContent).toContain(s)
    type(/^Shock size/, '0.01')
    expect(container.textContent).toContain('Shock equals a normal day: nothing to see.')
    type(/^Shock size/, '0.005')
    expect(container.textContent).toContain('quiet day inside window')
    type(/^Shock size/, '0.1')
    type(/^Window m/, '5')
    clean(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('0.2324')
  })
  it('i15-2 defaults, presets, optimum', () => {
    const { container } = render(<UC11Visual id="i15-2" />)
    for (const s of ['0.5962', '3.35', '0.1613', '6.20', '6.26']) expect(container.textContent).toContain(s)
    click(/Jump to optimum/)
    expect(container.textContent).toContain('At the optimum.')
    click(/Split the day/)
    expect(container.textContent).toContain('Equal quality: equal weights are optimal.')
    click(/Garman–Klass composite/)
    expect(container.textContent).toContain('8.40')
    clean(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('0.5962')
  })
})
