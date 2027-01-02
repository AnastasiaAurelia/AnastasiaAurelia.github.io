import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC31Visual from '../uc31'
import { VISUAL_IDS } from '../uc31-ids'

afterEach(cleanup)

const chapters = import.meta.glob('/src/content/library/uc31/0[123]-*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const markers = Object.values(chapters).flatMap((md) => [...md.matchAll(/<!--\s*visual:([a-z0-9-]+)\s*-->/g)].map((m) => m[1]))

const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const cleanNumbers = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const text = (c: HTMLElement) => (c.textContent ?? '').replace(/\u202f|\u2009/g, ' ')

describe('UC31 ch1–3: ids', () => {
  it('chapters 1 to 3 are on the site and every marker is implemented', () => {
    expect(markers.length).toBeGreaterThan(0)
    for (const id of markers) expect(VISUAL_IDS as readonly string[]).toContain(id)
  })
  it('every implemented id of chapters 1 to 3 appears in the chapters', () => {
    const mine = (VISUAL_IDS as readonly string[]).filter((id) => /^[fi][123]-/.test(id))
    expect([...mine].sort()).toEqual([...new Set(markers)].sort())
  })
})

describe('UC31 ch1–3: every figure renders real numbers and exposes an accessible name', () => {
  for (const id of VISUAL_IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC31Visual id={id} />)
      clean(container)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"]').length).toBeGreaterThan(0)
      for (const svg of container.querySelectorAll('svg')) {
        if (svg.getAttribute('aria-hidden') !== 'true') expect(svg.getAttribute('aria-label') ?? '').not.toBe('')
      }
    })
  }
  it('unknown ids render nothing', () => {
    expect(render(<UC31Visual id="f9-9" />).container.textContent).toBe('')
  })
})

describe('UC31 ch1 figures', () => {
  it('f1-1 names the largest gap', () => {
    const { container } = render(<UC31Visual id="f1-1" />)
    expect(text(container)).toContain('gap 1.365 to 1.425')
  })
  it('f1-2 draws all sixteen symbols', () => {
    const { container } = render(<UC31Visual id="f1-2" />)
    expect(container.querySelectorAll('svg[role="img"]').length).toBe(16)
  })
  it('f1-4 shows Example 1.8', () => {
    const { container } = render(<UC31Visual id="f1-4" />)
    expect(text(container)).toContain('138.85')
    expect(text(container)).toContain('−43.9')
  })
  it('f1-5 labels the three trimmer values', () => {
    const { container } = render(<UC31Visual id="f1-5" />)
    const t = text(container)
    for (const s of ['0.0476', '0.1000', '0.1667', '0.238 V', '18.9 µs', '21.6 µs']) expect(t).toContain(s)
  })
  it('i1-1 defaults, presets and edge texts', () => {
    const { container } = render(<UC31Visual id="i1-1" />)
    const t = () => text(container)
    for (const s of ['9.200 V', '9.20 mA', '84.6 mW', '0.7 mW', '99.1 %', '1.07 A', '2.47 W', '0.034']) expect(t()).toContain(s)
    click('Set RL = Rs')
    expect(t()).toContain('50.0 %')
    expect(t()).toContain('1.000')
    click('Preset Failed')
    expect(t()).toContain('3.20 mA')
    setField(/RL, load resistance/, '0.01')
    expect(t()).toContain('RL must be at least 0.1 ohm')
    cleanNumbers(container)
    click('Preset Fresh')
    setField(/E, source voltage/, '20')
    setField(/Rs, source resistance/, '0.1')
    setField(/RL, load resistance/, '0.1')
    expect(t()).toContain('Check the power rating of any real resistor')
    cleanNumbers(container)
    click(/Reset to defaults/)
    expect(t()).toContain('84.6 mW')
    expect(t()).not.toContain('Check the power rating')
  })
  it('i1-2 defaults, zero and negative entries, chain', () => {
    const { container } = render(<UC31Visual id="i1-2" />)
    const t = () => text(container)
    for (const s of ['10.000', '20.00 dB', '40.0 µW', '4.00 mW', '0.00 dB', '34.5 dB', '53.09']) expect(t()).toContain(s)
    setField(/Rout/, '100')
    expect(t()).toContain('10.00 dB')
    setField(/^Vin/, '0')
    expect(t()).toContain('dB is not defined for zero voltage')
    cleanNumbers(container)
    setField(/^Vin/, '-0.2')
    expect(t()).toContain('magnitude used')
    setField(/Stage gain g1/, '0')
    expect(t()).toContain('22.5 dB')
    click(/Reset to defaults/)
    expect(t()).toContain('34.5 dB')
    expect(t()).not.toContain('magnitude used')
  })
})

describe('UC31 ch2 figures', () => {
  it('f2-1 lists the exact marked values', () => {
    const { container } = render(<UC31Visual id="f2-1" />)
    const t = text(container)
    for (const s of ['−3.010', '−6.990', '−20.043', '−84.29°', '+84.29°']) expect(t).toContain(s)
  })
  it('f2-2 gives the exact peak-to-peak values', () => {
    const { container } = render(<UC31Visual id="f2-2" />)
    const t = text(container)
    for (const s of ['1.9998 V', '0.9242 V', '0.3116 V', '0.3142 V']) expect(t).toContain(s)
  })
  it('f2-3 gives initial values and time constants', () => {
    const { container } = render(<UC31Visual id="f2-3" />)
    const t = text(container)
    for (const s of ['0.0476', '0.1667', '18.9 µs', '20.0 µs', '21.6 µs', '2.222 pF']) expect(t).toContain(s)
  })
  it('f2-4 lists Q and bandwidth of the three circuits', () => {
    const { container } = render(<UC31Visual id="f2-4" />)
    const t = text(container)
    for (const s of ['Q = 3.34', 'Q = 5.43', 'Q = 23.31', 'BW = 136.12 kHz', 'BW = 83.77 kHz', 'BW = 19.52 kHz']) expect(t).toContain(s)
  })
  it('f2-6 gives the crossings and skirt values', () => {
    const { container } = render(<UC31Visual id="f2-6" />)
    const t = text(container)
    for (const s of ['0.6436', '0.5098', '−12.30', '−24.61', '−36.91']) expect(t).toContain(s)
  })
  it('i2-1 defaults, status texts, clamping', () => {
    const { container } = render(<UC31Visual id="i2-1" />)
    const t = () => text(container)
    for (const s of ['1.061 kHz', '0.150 ms', '0.4472', '−6.99 dB', '−63.43°', '−6.02 dB', '−0.97 dB', '2.000', 'neither (this is a filter']) expect(t()).toContain(s)
    setField(/Probe frequency/, '20000')
    expect(t()).toContain('integrating (error < 0.5 percent)')
    click('High-pass')
    expect(t()).toContain('neither')
    setField(/Probe frequency/, '100')
    expect(t()).toContain('differentiating (error < 0.5 percent)')
    setField(/Probe frequency/, '20000000')
    expect(t()).toContain('value limited to range')
    cleanNumbers(container)
    click(/Reset to defaults/)
    expect(t()).toContain('−63.43°')
  })
  it('i2-1 at the corner reads exactly −3.01 dB and ±45.00°', () => {
    const { container } = render(<UC31Visual id="i2-1" />)
    // choose R and C so that fc is an exact round number: R = 1000, C = 159.155 nF gives fc ≈ 1000 Hz
    setField(/^R/, '1000')
    setField(/^C/, '159.155')
    setField(/Probe frequency/, '1000')
    const t = text(container)
    expect(t).toContain('−3.01 dB')
    expect(t).toMatch(/−45\.0\d°/)
  })
  it('i2-2 defaults and loading', () => {
    const { container } = render(<UC31Visual id="i2-2" />)
    const t = () => text(container)
    for (const s of ['644.0 µH', '10.00 kΩ', '83.77 kHz', '5.43', '498.8 kHz', '415.0 kHz', '455.0 kHz', '1.000 (0.00 dB)', '3.80 µs']) expect(t()).toContain(s)
    fireEvent.click(screen.getByRole('checkbox', { name: /open circuit/ }))
    expect(t()).not.toContain('83.77 kHz')
    expect(t()).not.toContain('1.000 (0.00 dB)')
    setField(/R load on the secondary/, '1000')
    expect(t()).toContain('16.00 kΩ')
    click(/Reset to defaults/)
    expect(t()).toContain('83.77 kHz')
    cleanNumbers(container)
  })
  it('i2-2 low-Q message', () => {
    const { container } = render(<UC31Visual id="i2-2" />)
    fireEvent.click(screen.getByRole('checkbox', { name: /open circuit/ }))
    setField(/R load on the secondary/, '100')
    setField(/Turns ratio/, '1')
    expect(text(container)).toContain('low Q: the f0 plus or minus BW/2 rule is poor; exact fL and fH shown')
    cleanNumbers(container)
  })
  it('i2-3 defaults, clipping, m = 1', () => {
    const { container } = render(<UC31Visual id="i2-3" />)
    const t = () => text(container)
    for (const s of ['23.87 µs', '15.92 kHz', '−0.41 dB', '−29.13 dB', '0.884 nF', 'follows the envelope']) expect(t()).toContain(s)
    setField(/RL·CF/, '100')
    expect(t()).toContain('diagonal clipping')
    setField(/Modulation depth/, '1')
    expect(t()).toContain('no finite capacitor can follow 100 percent modulation at all instants')
    cleanNumbers(container)
    setField(/Modulation depth/, '1.5')
    expect(t()).toContain('m limited to 0.10 to 1.00')
    click(/Reset to defaults/)
    expect(t()).toContain('23.87 µs')
  })
})

describe('UC31 ch3 figures', () => {
  it('f3-1 marked points', () => {
    const { container } = render(<UC31Visual id="f3-1" />)
    const t = text(container)
    for (const s of ['0.6000', '0.2105', '0.6405', '1.0000', '9.853', '59.9 mV', 'breakdown (far to the left']) expect(t).toContain(s)
  })
  it('f3-2 swing extremes', () => {
    const { container } = render(<UC31Visual id="f3-2" />)
    const t = text(container)
    for (const s of ['+0.9163', '0.756', '0.8310', '+7.425', '2.73', '4.321', '6.02 Ω']) expect(t).toContain(s)
  })
  it('f3-3 averages and peaks', () => {
    const { container } = render(<UC31Visual id="f3-3" />)
    const t = text(container)
    for (const s of ['average 10.46 V', 'average 10.11 V', 'average 20.23 V', 'peak 33.24 V', 'peak 16.27 V', 'peak 32.54 V']) expect(t).toContain(s)
  })
  it('f3-4 window numbers', () => {
    const { container } = render(<UC31Visual id="f3-4" />)
    const t = text(container)
    for (const s of ['49.17 mA', '57.50 mA', '65.83 mA', '88.70 Ω', '3.529 V', '1.714 V', 'worst case 9.17 mA']) expect(t).toContain(s)
  })
  it('f3-5 clip angles', () => {
    const { container } = render(<UC31Visual id="f3-5" />)
    const t = text(container)
    for (const s of ['36.44°', '143.56°', '−4.545 V']) expect(t).toContain(s)
  })
  it('i3-1 defaults and edge cases', () => {
    const { container } = render(<UC31Visual id="i3-1" />)
    const t = () => text(container)
    for (const s of ['Exact: VD = 0.6786 V, ID = 4.321 mA', 'Ideal: 5.000 mA (error +15.7 %)', 'Constant drop 0.7 V: 4.300 mA (error −0.5 %)', 'Vγ = 0.6339 V', 'rf = 6.65 Ω', ': 4.337 mA (error +0.4 %)', '6.017 Ω']) expect(t()).toContain(s)
    setField(/^VS/, '0.5')
    expect(t()).toContain('0 mA (diode assumed off) (error −100 %)')
    cleanNumbers(container)
    setField(/^VS/, '0.2')
    setField(/^R/, '100000')
    setField(/^IS/, '1e-16')
    expect(t()).toContain('not meaningful (exact current < 1 nA)')
    cleanNumbers(container)
    click('Models off')
    expect(t()).not.toContain('Ideal:')
    click(/Reset to defaults/)
    expect(t()).toContain('Exact: VD = 0.6786 V')
  })
  it('i3-2 defaults, topologies and edge cases', () => {
    const { container } = render(<UC31Visual id="i3-2" />)
    const t = () => text(container)
    for (const s of ['Vpk = 15.57 V', '0.156 A', 'fr = 120 Hz', '26.4 ripple periods', '= 0.590 V', 'Exact Vr = 0.533 V', 'VDC ≈ Vpk − Vr/2 = 15.28 V', '0.70 ms']) expect(t()).toContain(s)
    click('Half-wave')
    expect(t()).toContain('fr = 60 Hz')
    expect(t()).toContain('Vpk = 16.27 V')
    click('Bridge')
    click(/Reset to defaults/)
    setField(/^C/, '10')
    setField(/^RL/, '10')
    expect(t()).toContain('RL C is shorter than the ripple period: the ripple formula is not valid')
    expect(t()).toContain('formula > Vpk (not meaningful)')
    expect(container.querySelector('s')).not.toBeNull()
    cleanNumbers(container)
  })
})
