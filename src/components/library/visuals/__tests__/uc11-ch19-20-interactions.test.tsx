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

const IDS = ['f19-1', 'i19-2', 'f19-2', 'f19-4', 'i19-1', 'f19-3', 'f19-5', 'f20-1', 'i20-1', 'f20-2', 'f20-3', 'i20-2', 'f20-4']

describe('UC11 ch19–20 render', () => {
  it.each(IDS)('%s renders a figure with an accessible graphic and no NaN', (id) => {
    const { container } = render(<UC11Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    expect(container.querySelector('svg[role="img"], [role="img"]')).not.toBeNull()
    clean(container)
  })
})

describe('UC11 ch19 interactives', () => {
  it('i19-1 defaults and regimes', () => {
    const { container } = render(<UC11Visual id="i19-1" />)
    for (const s of ['2.9200', '5.1664', '0.600', 'converges smoothly']) expect(container.textContent).toContain(s)
    expect(container.textContent).toMatch(/Steps until[^]*10/)
    type(/^Learning rate/, '0.5')
    expect(container.textContent).toContain('lands on the minimum in one step')
    type(/^Learning rate/, '1')
    expect(container.textContent).toContain('oscillates forever, no convergence')
    type(/^Learning rate/, '1.25')
    type(/^Number of steps/, '30')
    expect(container.textContent).toContain('diverges: error grows by factor')
    clean(container)
    type(/^Start x/, '4')
    expect(container.textContent).toContain('already at the minimum')
    clean(container)
    type(/^Learning rate/, '1.4')
    expect(container.textContent).toContain('Allowed range: 0.01 to 1.25')
    click(/Reset/)
    expect(container.textContent).toContain('2.9200')
  })
  it('i19-2 defaults, exact fit at degree 5, moved validation people', () => {
    const { container } = render(<UC11Visual id="i19-2" />)
    for (const s of ['6.69', '0.16', '2.98', 'lowest validation MSE']) expect(container.textContent).toContain(s)
    type(/^Polynomial degree/, '5')
    expect(container.textContent).toContain('exact fit: training MSE = 0 (six points, six coefficients)')
    clean(container)
    click(/Move validation people to training/)
    expect(container.textContent).toContain('no longer an exact interpolation')
    expect(container.textContent).not.toContain('exact fit: training MSE = 0')
    clean(container)
    click(/Test set hidden/)
    expect(container.textContent).toContain('hidden')
    click(/Reset/)
    expect(container.textContent).toContain('6.69')
  })
})

describe('UC11 ch20 interactives', () => {
  it('i20-1 defaults, exact identity, validation and Stratonovich note', () => {
    const { container } = render(<UC11Visual id="i20-1" />)
    for (const s of ['0 (exact identity)', '0.3536', '0.46875', '0.0000']) expect(container.textContent).toContain(s)
    click(/θ = 0\.5 midpoint/)
    expect(container.textContent).toContain('Stratonovich: ordinary chain rule')
    expect(container.textContent).toContain('0 (exact identity)')
    type(/^Horizon T/, 'abc')
    expect(container.textContent).toContain('enter a number between 0.25 and 4')
    fireEvent.change(screen.getByLabelText(/^Steps n/), { target: { value: '1' } })
    expect(container.textContent).toContain('n = 2')
    clean(container)
    fireEvent.change(screen.getByLabelText(/^Steps n/), { target: { value: '14' } })
    expect(container.textContent).toContain('integrand steps hidden')
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('0.3536')
  })
  it('i20-2 defaults, mismatch note, static hedge, budget guard', () => {
    const { container } = render(<UC11Visual id="i20-2" />)
    for (const s of ['6.8887', '0.5977', '0.027359', '0.3447']) expect(container.textContent).toContain(s)
    expect(container.textContent).not.toContain('volatility mismatch')
    click(/set σ_real separately/)
    type(/^Realized volatility/, '0.25')
    expect(container.textContent).toContain('volatility mismatch: hedging error has nonzero mean')
    type(/^Rebalancing dates/, '1')
    expect(container.textContent).toContain('static hedge: one trade at t = 0')
    clean(container)
    type(/^Rebalancing dates/, '1000')
    type(/^Paths M/, '20000')
    expect(container.textContent).toContain('Too many paths × dates; reduce M or N')
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('6.8887')
    expect(container.textContent).not.toContain('Too many paths')
  })
})
