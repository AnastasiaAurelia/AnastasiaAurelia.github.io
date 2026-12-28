import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC04Visual from '../uc04'
import { VISUAL_IDS } from '../uc04-ids'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|-0\.0/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const radio = (name: RegExp | string) => fireEvent.click(screen.getByRole('radio', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC04 ch19–20 — every figure renders without NaN', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi](19|20)-/.test(id))
  it('has the 12 ids', () => expect(ids.length).toBe(12))
  for (const id of ids) {
    it(`${id} renders`, () => {
      const { container } = render(<UC04Visual id={id} />)
      expect(container.querySelector('svg')).not.toBeNull()
      clean(container)
      // KaTeX draws its own radical signs as decorative svgs inside .katex
      for (const svg of container.querySelectorAll('svg:not(.katex svg)')) expect(svg.getAttribute('aria-label') ?? '').not.toBe('')
    })
  }
})

describe('i19-1', () => {
  it('default readouts, field A tilt, point-along-curl, zero curl state, reset', () => {
    const { container } = render(<UC04Visual id="i19-1" />)
    expect(container.textContent).toContain('curl F(P₀) = (0.000, 0.000, 3.000)')
    expect(container.textContent).toContain('predicted w₀ = ½ curl F(P₀) · u = 1.5000')
    expect(container.textContent).toContain('measured wₐ = 1.6875')
    expect(container.textContent).toContain('difference wₐ − w₀ = 0.1875')
    radio(/^A:/)
    setField(/^φᵤ/, '60')
    expect(container.textContent).toContain('measured wₐ = 0.5000')
    radio(/^B:/)
    setField(/^φᵤ/, '0')
    expect(container.textContent).toContain('measured wₐ = -0.5000'.replace('-', '−'))
    radio(/^D:/)
    setField(/^x₀/, '0')
    expect(container.textContent).toContain('curl is zero here')
    expect((screen.getByRole('button', { name: 'point axle along curl' }) as HTMLButtonElement).disabled).toBe(true)
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('measured wₐ = 1.6875')
  })
})

describe('i19-2', () => {
  it('links / does not link / singular / n = 2', () => {
    const { container } = render(<UC04Visual id="i19-2" />)
    expect(container.textContent).toContain('numerical circulation = 6.2832')
    expect(container.textContent).toContain('links the z-axis')
    radio('2')
    expect(container.textContent).toContain('numerical circulation = 12.5664')
    radio('1')
    setField(/^x₀/, '1.5')
    expect(container.textContent).toContain('numerical circulation = 0.0000')
    expect(container.textContent).toContain('does not link the z-axis')
    setField(/^x₀/, '1.01')
    expect(container.textContent).toContain('where F is not defined: no value')
    expect(container.textContent).not.toContain('numerical circulation')
    clean(container)
  })
})

describe('i20-1', () => {
  it('defaults, curl-zero state, pure rotation', () => {
    const { container } = render(<UC04Visual id="i20-1" />)
    expect(container.textContent).toContain('curl = c − b = 4.000')
    expect(container.textContent).toContain('τ = 1.6005')
    expect(container.textContent).toContain('angular acceleration τ / 0.5 = 3.201')
    expect(container.textContent).toContain('dumbbell minus disc = 1.201')
    click('Make curl zero')
    expect(container.textContent).toContain('curl = 0.000: disc does not spin')
    expect(container.textContent).toContain('but the dumbbell is turned')
    setField(/^α/, '0')
    click('Pure rotation')
    expect(container.textContent).toContain('curl = c − b = 2.000')
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('τ = 1.6005')
  })
})

describe('i20-2', () => {
  it('defaults, tilt 90° state, reset', () => {
    const { container } = render(<UC04Visual id="i20-2" />)
    expect(container.textContent).toContain('= 0.01571 Wb')
    expect(container.textContent).toContain('= 4.935 V')
    expect(container.textContent).toContain('EMF at t = 0.00 ms: 0.000 V')
    expect(container.textContent).toContain('= 7.854 V/m')
    setField(/^θ/, '90')
    expect(container.textContent).toContain('B lies in the plane of the loop: no flux, EMF = 0')
    expect(container.textContent).toContain('= 0.000 V')
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('= 4.935 V')
  })
})
