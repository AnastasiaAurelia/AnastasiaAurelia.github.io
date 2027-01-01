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

describe('UC29 chapters 10–12 render', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi](10|11|12)-/.test(id))
  // The chapters' own placement markers are the expected set, so the list cannot go stale against a hand count.
  const chapters = import.meta.glob('/src/content/library/uc29/1[012]-*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
  const placed = Object.values(chapters).flatMap((md) => [...md.matchAll(/<!-- visual:([fi]\d+-\d+) -->/g)].map((m) => m[1]))
  it('registers exactly the 23 ids placed in chapters 10–12, once each', () => {
    expect(placed).toHaveLength(23)
    expect(new Set(ids).size).toBe(ids.length)
    expect([...ids].sort()).toEqual([...placed].sort())
  })
  for (const id of ids) {
    it(`${id} renders a figure with no NaN`, () => {
      const { container } = render(<UC29Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"]').length).toBeGreaterThan(0)
      clean(container)
    })
  }
})

describe('i10-1 RC driven by a sinusoid', () => {
  it('shows the Worked example 10.2 defaults', () => {
    const { container } = render(<UC29Visual id="i10-1" />)
    has(container, ['100.0 μs', '2.000', '0.4472', '1.342 V', '−63.43°', '55.36 μs', '−0.600 V', '1592 Hz'])
    clean(container)
  })
  it('worded states at the frequency extremes, with no NaN', () => {
    const { container } = render(<UC29Visual id="i10-1" />)
    setField(/Resistance R/, '5000')
    setField(/Angular frequency/, '1e7')
    has(container, ['ω ≫ 1/RC'])
    clean(container)
    setField(/Angular frequency/, '100')
    setField(/Resistance R/, '100')
    setField(/Capacitance C/, '1')
    has(container, ['ω ≪ 1/RC'])
    clean(container)
  })
  it('reset restores the defaults', () => {
    const { container } = render(<UC29Visual id="i10-1" />)
    setField(/Source amplitude/, '5')
    click(/Reset to defaults/)
    has(container, ['1.342 V'])
  })
})

describe('i10-2 resonance explorer', () => {
  it('series and parallel defaults agree', () => {
    const { container } = render(<UC29Visual id="i10-2" />)
    has(container, ['31 623', '5033 Hz', '5000 rad/s', '6.325', '34 221', '29 221', '1.0000', '2500 s⁻¹', '31 524'])
    click('Parallel')
    has(container, ['31 623', '5000 rad/s', '6.325', '34 221', '29 221', '2500 s⁻¹'])
    clean(container)
  })
  it('overdamped, critical and very-high-Q states', () => {
    const { container } = render(<UC29Visual id="i10-2" />)
    setField(/Resistance R/, '1000')
    setField(/Inductance L/, '1')
    setField(/Capacitance C/, '1')
    has(container, ['Q < 0.5: overdamped'])
    clean(container)
    setField(/Resistance R/, '1')
    setField(/Inductance L/, '100')
    setField(/Capacitance C/, '0.01')
    has(container, ['very high Q'])
    clean(container)
  })
})

describe('i11-1 closed-loop gain versus A', () => {
  it('non-inverting defaults', () => {
    const { container } = render(<UC29Visual id="i11-1" />)
    has(container, ['10.00', '9.99990', '4.99995 V', '5.000 μV', '−10.0 ppm', '1.00e5'])
    clean(container)
  })
  it('inverting defaults', () => {
    const { container } = render(<UC29Visual id="i11-1" />)
    click('Inverting')
    has(container, ['−9.00', '−8.99991', '−4.49996 V', '−4.500 μV'])
    clean(container)
  })
  it('saturation and a tiny A show worded states', () => {
    const { container } = render(<UC29Visual id="i11-1" />)
    setField(/Input v_IN/, '2')
    has(container, ['Output saturated: the rule v+ ≈ v− does not hold', '12.00000 V (saturated)'])
    clean(container)
    setField(/Op-amp gain A/, '100')
    clean(container)
    click(/Reset to defaults/)
    has(container, ['9.99990'])
  })
})

describe('i11-2 integrator and differentiator', () => {
  it('defaults: 5.00 V peak to peak, −10.00 V/ms', () => {
    const { container } = render(<UC29Visual id="i11-2" />)
    has(container, ['100.0 μs', '5.00 V', '−10.00 V/ms'])
    clean(container)
  })
  it('offset with a long window saturates; shunt shows the low-pass warning', () => {
    const { container } = render(<UC29Visual id="i11-2" />)
    setField(/Frequency f/, '100')
    setField(/Resistance R/, '1')
    setField(/Capacitance C/, '1')
    setField(/Offset V_os/, '2')
    has(container, ['the integrator has saturated', 'rail reached at t ='])
    clean(container)
    click('Shunt on')
    has(container, ['R_p C is shorter than the period'])
    clean(container)
  })
  it('differentiator marks off-scale spikes with no NaN', () => {
    const { container } = render(<UC29Visual id="i11-2" />)
    click('Differentiator')
    has(container, ['▲ off scale'])
    clean(container)
    click('Sine')
    clean(container)
  })
})
