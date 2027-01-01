import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC29Visual from '../uc29'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC29 i4-1', () => {
  it('Expo Dweeb defaults and square-law defaults', () => {
    const { container } = render(<UC29Visual id="i4-1" />)
    for (const s of ['0.5616 V', '0.4384 A', '2.281 Ω', '1.281 Ω']) expect(container.textContent).toContain(s)
    click('Square law')
    for (const s of ['2.5616 V', '2.4384 mA', '0.3202 kΩ', '1.050 kΩ']) expect(container.textContent).toContain(s)
    clean(container)
  })
  it('device off and non-passive notes', () => {
    const { container } = render(<UC29Visual id="i4-1" />)
    setField(/Source voltage V/, '-1')
    expect(container.textContent).toContain('p < 0: the Expo Dweeb is delivering power')
    click('Square law')
    setField(/Source voltage V/, '0.5')
    expect(container.textContent).toContain('Device off: v_D = V, i_D = 0')
    expect(container.textContent).toContain('open circuit (slope 0)')
    expect(container.textContent).toContain('static resistance undefined')
    expect(container.textContent).not.toMatch(/NaN|Infinity/)
  })
  it('rejects out-of-range input and keeps the old value', () => {
    const { container } = render(<UC29Visual id="i4-1" />)
    setField(/Resistance R/, '50')
    expect(container.textContent).toContain('R must be between 0.1 and 10 Ω')
    expect(container.textContent).toContain('0.5616 V')
  })
})

describe('UC29 i4-2', () => {
  it('lecture and diode-like defaults', () => {
    const { container } = render(<UC29Visual id="i4-2" />)
    for (const s of ['0.2500 A', '0.4296 A', '0.1580 A', '2.718', '71.8%', '25.0%']) expect(container.textContent).toContain(s)
    click(/Diode-like/)
    for (const s of ['1.000 mA', '0.4918 mA', '0.3297 mA', '1.492', '23.0%', '10.0%']) expect(container.textContent).toContain(s)
    clean(container)
  })
})

describe('UC29 i5-1', () => {
  it('defaults', () => {
    const { container } = render(<UC29Visual id="i5-1" />)
    for (const s of ['1.2947 V', '2.2947 V', '1.6763 mA', '−10.358', '6.0400 V', '0.4900 mA', '−5.600']) expect(container.textContent).toContain(s)
    clean(container)
  })
  it('cut-off and triode states never print a number', () => {
    const { container } = render(<UC29Visual id="i5-1" />)
    setField(/Input v_I/, '0.5')
    expect(container.textContent).toContain('cut-off: v_O = V_S, i_DS = 0, gain 0')
    setField(/Input v_I/, '3.2')
    expect(container.textContent).toContain('triode: the saturation formula is invalid')
    clean(container)
  })
})

describe('UC29 i5-2', () => {
  it('defaults', () => {
    const { container } = render(<UC29Visual id="i5-2" />)
    for (const s of ['[1.35, 1.95] V', 'all in saturation', '3.12 V', '−5.20', '6.31 V', '+1.20 V / −1.92 V']) expect(container.textContent).toContain(s)
    clean(container)
  })
  it('off, triode and too-large amplitude', () => {
    const { container } = render(<UC29Visual id="i5-2" />)
    setField(/DC offset/, '0.2')
    expect(container.textContent).toContain('device off all the time: output stays at 8.00 V, no signal')
    setField(/DC offset/, '3.5')
    expect(container.textContent).toContain('device in triode: output squeezed near ground, gain lost')
    setField(/DC offset/, '1.65')
    setField(/Triangle amplitude/, '0.8')
    expect(container.textContent).toContain('no offset keeps this swing inside saturation')
    clean(container)
  })
})

describe('UC29 i6-1', () => {
  it('defaults', () => {
    const { container } = render(<UC29Visual id="i6-1" />)
    for (const s of ['8.000 V', '0.500 mA', '1.000 mA/V', '−4.00', '[1.000, 3.000] V', '1.000 V', '5.0%', '2.50%', '−0.420 / +0.380 V']) expect(container.textContent).toContain(s)
    clean(container)
  })
  it('cutoff, triode, clipping, triangle', () => {
    const { container } = render(<UC29Visual id="i6-1" />)
    setField(/Bias V_I/, '1.05')
    setField(/Amplitude V_m/, '0.3')
    expect(container.textContent).toContain('Clipping: input reaches cutoff')
    setField(/Bias V_I/, '0.8')
    expect(container.textContent).toContain('Bias in cutoff: gain 0, no amplification')
    expect(container.textContent).toContain('not defined: no overdrive')
    setField(/Bias V_I/, '3.4')
    expect(container.textContent).toContain('Bias in triode: the saturation small-signal model does not apply')
    setField(/Bias V_I/, '2')
    setField(/Amplitude V_m/, '0')
    expect(container.textContent).toContain('0 (no signal)')
    click('Triangle')
    setField(/Amplitude V_m/, '0.2')
    expect(container.textContent).toContain('sine only')
    clean(container)
  })
})

describe('UC29 i6-2', () => {
  it('defaults and statuses', () => {
    const { container } = render(<UC29Visual id="i6-2" />)
    for (const s of ['0.500 mA', '8.000 V', '7.580 V', '8.380 V', '0.800 V', '−4.00', '(2.000 V, 2.000 mA)']) expect(container.textContent).toContain(s)
    setField(/Bias V_I/, '0.8')
    expect(container.textContent).toContain('cutoff: no current, no gain')
    setField(/Bias V_I/, '3.4')
    expect(container.textContent).toContain('bias beyond saturation (triode)')
    setField(/Bias V_I/, '2')
    setField(/Amplitude V_m/, '0')
    expect(container.textContent).toContain('DC only')
    clean(container)
  })
})
