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

describe('UC29 ch1–3: every figure renders real numbers and exposes an accessible name', () => {
  for (const id of VISUAL_IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC29Visual id={id} />)
      clean(container)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"]').length).toBeGreaterThan(0)
      for (const svg of container.querySelectorAll('svg')) {
        if (svg.getAttribute('aria-hidden') !== 'true') expect(svg.getAttribute('aria-label') ?? '').not.toBe('')
      }
    })
  }
  it('unknown ids render nothing', () => {
    expect(render(<UC29Visual id="f9-9" />).container.textContent).toBe('')
  })
})

describe('UC29 i1-1', () => {
  it('defaults', () => {
    const { container } = render(<UC29Visual id="i1-1" />)
    for (const s of ['10.000 mA', '1.000 mS', '100.0 mW', '40.0%', '15.81 V']) expect(container.textContent).toContain(s)
  })
  it('over rating warns, out-of-range R is rejected and the old value kept', () => {
    const { container } = render(<UC29Visual id="i1-1" />)
    setField(/Voltage v/, '20')
    expect(container.textContent).toContain('Above the assumed 0.25 W rating')
    setField(/Resistance R/, '50')
    expect(container.textContent).toContain('R must be between 0.1 and 10 kΩ')
    expect(container.textContent).toContain('20.000 mA')
  })
})

describe('UC29 i1-2', () => {
  it('defaults and balance', () => {
    const { container } = render(<UC29Visual id="i1-2" />)
    for (const s of ['6.750 V', '4.500 V', '54.000 mW', '2.667 kΩ']) expect(container.textContent).toContain(s)
    setField(/^R5/, '3')
    expect(container.textContent).not.toContain('bridge balanced')
    click(/Balance the bridge/)
    expect(container.textContent).toContain('i3 = 0.000 mA: bridge balanced')
  })
  it('cannot balance out of range', () => {
    const { container } = render(<UC29Visual id="i1-2" />)
    setField(/^R1/, '0.5')
    setField(/^R2/, '10')
    click(/Balance the bridge/)
    expect(container.textContent).toContain('Cannot balance within the slider range')
  })
})

describe('UC29 i2-1 and i2-2', () => {
  it('i2-1 defaults', () => {
    const { container } = render(<UC29Visual id="i2-1" />)
    for (const s of ['0.667 kΩ', '8.000 V', '12.000 mA', '6.857 V', '1.714 mA', '11.76 mW', '24.00 mW']) expect(container.textContent).toContain(s)
  })
  it('i2-1 no source and near short', () => {
    const { container } = render(<UC29Visual id="i2-1" />)
    setField(/^V/, '0')
    setField(/^I/, '0')
    expect(container.textContent).toContain('no source: P = 0')
    clean(container)
  })
  it('i2-2 defaults and messages', () => {
    const { container } = render(<UC29Visual id="i2-2" />)
    for (const s of ['6.000 V', '2.000 V', '8.000 V', '32.00 mW', '20.00 mW', '12.00 mW']) expect(container.textContent).toContain(s)
    setField(/^I/, '0')
    expect(container.textContent).toContain('one source acting: power adds trivially (X = 0)')
    setField(/^I/, '-5')
    expect(container.textContent).toContain('cross term negative: P < S')
  })
})

describe('UC29 i3-1', () => {
  it('defaults: 8 of 8, margin left 0.10 V', () => {
    const { container } = render(<UC29Visual id="i3-1" />)
    for (const s of ['0.40 V', '0.10 V', '8 of 8']) expect(container.textContent).toContain(s)
  })
  it('noise at the margin is a boundary, above it errors appear', () => {
    const { container } = render(<UC29Visual id="i3-1" />)
    setField(/Noise amplitude/, '0.4')
    expect(container.textContent).toContain('boundary: not guaranteed')
    setField(/Noise amplitude/, '0.5')
    expect(container.textContent).toContain('0 of 8')
  })
  it('invalid order message', () => {
    const { container } = render(<UC29Visual id="i3-1" />)
    setField(/V_IL/, '2.5')
    setField(/V_IH/, '2.5')
    expect(container.textContent).toContain('Not a valid discipline: thresholds must increase')
    clean(container)
  })
})

describe('UC29 i3-2', () => {
  it('inverter defaults', () => {
    const { container } = render(<UC29Visual id="i3-2" />)
    for (const s of ['0.4545 V', '5.0000 V', '9.00 kΩ', '2.2727 mW']) expect(container.textContent).toContain(s)
    expect(container.textContent).not.toContain('✗')
  })
  it('NAND N = 2 fails V_OL, R_L,min = 18', () => {
    const { container } = render(<UC29Visual id="i3-2" />)
    click('NAND')
    for (const s of ['0.8333 V', '18.00 kΩ', '✗']) expect(container.textContent).toContain(s)
  })
  it('supply too low and bad order', () => {
    const { container } = render(<UC29Visual id="i3-2" />)
    setField(/^V_S/, '4')
    expect(container.textContent).toContain('V_high below V_OH: supply too low')
    setField(/^V_OL/, '0')
    expect(container.textContent).toContain('Choose 0 < V_OL < V_IL < V_IH < V_OH')
    clean(container)
  })
})
