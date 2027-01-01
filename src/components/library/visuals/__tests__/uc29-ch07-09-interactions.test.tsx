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
  for (const s of items) expect(c.textContent).toContain(s)
}

describe('UC29 chapters 7–9 render', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi][789]-/.test(id))
  it('lists all 18 ids', () => expect(ids.length).toBe(18))
  for (const id of ids) {
    it(`${id} renders a figure with no NaN`, () => {
      const { container } = render(<UC29Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"]').length).toBeGreaterThan(0)
      clean(container)
    })
  }
})

describe('UC29 i7-1', () => {
  it('defaults', () => {
    const { container } = render(<UC29Visual id="i7-1" />)
    has(container, ['5.000 ms', '4.161 V', '0.5000 mA', '8.047 ms', '1.609', '0.2500 μJ', '9.000 μJ', '63.2%'])
    clean(container)
  })
  it('edge cases are worded', () => {
    const { container } = render(<UC29Visual id="i7-1" />)
    setField(/Source after the step VI/, '1')
    has(container, ['No transient: the capacitor already sits at the final value', 'never reached'])
    clean(container)
    setField(/Source after the step VI/, '6')
    setField(/Threshold Vstar/, '6')
    has(container, ['asymptote', 'within 1% after 4.61 τ'])
    setField(/Threshold Vstar/, '8')
    has(container, ['Never reached: V* lies beyond the final value'])
    setField(/Threshold Vstar/, '-3')
    has(container, ['Already passed: V* lies before the starting value'])
    setField(/Threshold Vstar/, '1')
    expect(container.textContent).toContain('0.000 ms')
    clean(container)
  })
  it('rejects out-of-range input', () => {
    const { container } = render(<UC29Visual id="i7-1" />)
    setField(/Resistance R/, '500')
    has(container, ['R must be between 0.1 and 100 kΩ', '5.000 ms'])
  })
})

describe('UC29 i7-2', () => {
  it('defaults and approximation toggle', () => {
    const { container } = render(<UC29Visual id="i7-2" />)
    has(container, ['90.00 fF', '0.08049 V', '48.78 Ω', '180.0 ps', '4.390 ps', '335.2 ps', '10.14 ps', '120.3 ps', '33.05', '5.312 mW', '1.781 pJ'])
    click(/approximate v_B\(0\) = 0/)
    has(container, ['339.7 ps'])
    clean(container)
  })
  it('discipline and threshold edge cases', () => {
    const { container } = render(<UC29Visual id="i7-2" />)
    setField(/Valid low VOL/, '3')
    has(container, ['Invalid discipline: need V_OL < V_OH'])
    clean(container)
    setField(/Valid low VOL/, '0.4')
    setField(/Supply VS/, '2')
    setField(/Valid high VOH/, '2.5')
    // VOH above the supply is limited to V_S
    has(container, ['Threshold limited to V_S', 'never reaches V_OH'])
    clean(container)
  })
})

describe('UC29 i8-1', () => {
  it('defaults, refresh and slow refresh', () => {
    const { container } = render(<UC29Visual id="i8-1" />)
    has(container, ['2.000 ms', '0.713 ms', '12.0 ns', 'bit lost at t = 0.700 ms'])
    click(/Refresh on/)
    has(container, ['3.894 V', 'bit valid'])
    setField(/Refresh interval T_ref/, '1')
    has(container, ['Refresh too slow: bit lost at t = 0.700 ms'])
    clean(container)
  })
  it('a write too short for a big capacitor is worded', () => {
    const { container } = render(<UC29Visual id="i8-1" />)
    setField(/Storage capacitance C/, '10')
    has(container, ['the 50 ns write only reaches'])
    clean(container)
  })
})

describe('UC29 i8-2', () => {
  it('defaults and equilibrium', () => {
    const { container } = render(<UC29Visual id="i8-2" />)
    has(container, ['1.000e4 rad/s', '1591.5 Hz', '628.3 μs', '100.0 Ω', '10.000 V', '50.000 mA', '12.500 μJ'])
    setField(/Initial capacitor voltage v_0/, '5')
    has(container, ['At equilibrium: nothing oscillates.'])
    clean(container)
  })
  it('Play toggles to Pause', () => {
    render(<UC29Visual id="i8-2" />)
    click('Play')
    expect(screen.getByRole('button', { name: 'Pause' })).toBeTruthy()
    click('Pause')
  })
})

describe('UC29 i9-1', () => {
  it('series defaults', () => {
    const { container } = render(<UC29Visual id="i9-1" />)
    has(container, ['1000 s⁻¹', '10000 rad/s', '9949.9 rad/s', '0.100', '5.00', 'underdamped', '−1000 ± j9949.9', '72.9%', '8.646 V at 315.7 μs', '3.84 ms'])
    clean(container)
  })
  it('parallel defaults', () => {
    const { container } = render(<UC29Visual id="i9-1" />)
    click(/^Parallel$/)
    has(container, ['500.0 s⁻¹', '9987.5 rad/s', '10.0', '7.30 V at T_d = 629.1 μs', 'n/a: series zero-state only'])
    clean(container)
  })
  it('lossless, critical and at-rest cases', () => {
    const { container } = render(<UC29Visual id="i9-1" />)
    setField(/Resistance R/, '0')
    has(container, ['unbounded (lossless)', 'never settles', 'lossless (pure LC)'])
    clean(container)
    click('Critical R')
    has(container, ['critically damped', 'none (not oscillatory)', '−10000 (double)'])
    setField(/Resistance R/, '500')
    has(container, ['overdamped', '0% (no overshoot)'])
    clean(container)
    setField(/Initial voltage v\(0\)/, '5')
    has(container, ['Already at rest'])
    clean(container)
  })
  it('critical R outside the slider range is stated', () => {
    const { container } = render(<UC29Visual id="i9-1" />)
    setField(/Inductance L/, '100')
    setField(/Capacitance C/, '0.1')
    click('Critical R')
    has(container, ['outside the slider range'])
    clean(container)
  })
  it('Reset restores the defaults', () => {
    const { container } = render(<UC29Visual id="i9-1" />)
    setField(/Resistance R/, '300')
    click(/Reset/)
    has(container, ['underdamped', '1000 s⁻¹'])
  })
})
