import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC29Visual from '../uc29'
import { VISUAL_IDS } from '../uc29-ids'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const has = (c: HTMLElement, items: string[]) => {
  for (const s of items) expect((c.textContent ?? '').replace(/\u2009/g, ' ')).toContain(s)
}

describe('UC29 chapters 13–14 render', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi](13|14)-/.test(id))
  it('lists all 12 ids', () => expect(ids.length).toBe(12))
  for (const id of ids) {
    it(`${id} renders a figure with no NaN`, () => {
      const { container } = render(<UC29Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"]').length).toBeGreaterThan(0)
      clean(container)
    })
  }
})

describe('i13-1 energy ledger', () => {
  it('shows the defaults of the spec', () => {
    const { container } = render(<UC29Visual id="i13-1" />)
    has(container, ['1.00 ms', '63.21 µJ', '19.98 µJ', '43.23 µJ', '68.4%', '100 mW', 'supplied − stored − dissipated = 0.00e0 J'])
    clean(container)
  })
  it('long charge: E_S → CV², and R changes only the peak power', () => {
    const { container } = render(<UC29Visual id="i13-1" />)
    setField(/Charging time/, '10')
    has(container, ['100.00 µJ', '50.00 µJ'])
    setField(/Resistance R/, '1000000')
    has(container, ['100.00 µJ', '50.00 µJ', '100 µW'])
    clean(container)
  })
  it('reset restores the defaults', () => {
    const { container } = render(<UC29Visual id="i13-1" />)
    setField(/Charging time/, '5')
    click(/Reset/)
    has(container, ['63.21 µJ'])
  })
})

describe('i13-2 chip power', () => {
  it('shows the lecture numbers', () => {
    const { container } = render(<UC29Visual id="i13-2" />)
    has(container, ['125.0 kW', '250.0 W', '501×', '2.50 fJ', 'Speed is not modelled here (see Section 13.9)'])
    clean(container)
  })
  it('activity zero gives 0.000 W, no NaN', () => {
    const { container } = render(<UC29Visual id="i13-2" />)
    setField(/Activity/, '0')
    has(container, ['0.000 W'])
    clean(container)
  })
  it('a power above 1 MW is marked off scale with its true value', () => {
    const { container } = render(<UC29Visual id="i13-2" />)
    setField(/Pull-up resistance/, '1000')
    has(container, ['off scale'])
    clean(container)
  })
})

describe('i14-1 smoothing capacitor', () => {
  it('shows the defaults of the spec', () => {
    const { container } = render(<UC29Visual id="i14-1" />)
    has(container, ['4.400 V', '0.393 V', '0.440 V', '4.007 V', '0.4131 rad, 23.7°', '15.2'])
    clean(container)
  })
  it('small capacitor: the formula is flagged invalid and the exact ripple is 4.395 V', () => {
    const { container } = render(<UC29Visual id="i14-1" />)
    setField(/Capacitance C/, '0.1')
    has(container, ['formula invalid: RC is not much longer than T', '4.395 V'])
    clean(container)
  })
})

describe('i14-2 transmission line', () => {
  it('shows the lecture double take by default', () => {
    const { container } = render(<UC29Visual id="i14-2" />)
    has(container, ['3.333 V', '−0.333, +1.000', '6.667, 4.444, 5.185, 4.938 V', '3.333, 5.556, 4.815 V', '33.3%', '5.000 V'])
    clean(container)
  })
  it('short end, matched end and source-terminated line are worded', () => {
    const { container } = render(<UC29Visual id="i14-2" />)
    click('short')
    has(container, ['far end is held at 0 V; reflections are inverted'])
    click(/match Z₀/)
    has(container, ['3.333, 3.333, 3.333, 3.333 V', '0.0%'])
    click('open')
    setField(/Source resistance/, '50')
    has(container, ['source-terminated line: no reflection returns after 2T'])
    clean(container)
  })
})
