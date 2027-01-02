import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC31Visual from '../uc31'
import { VISUAL_IDS } from '../uc31-ids'

afterEach(cleanup)

const chapters = import.meta.glob('/src/content/library/uc31/0[456]-*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const markers = Object.values(chapters).flatMap((md) => [...md.matchAll(/<!--\s*visual:([a-z0-9-]+)\s*-->/g)].map((m) => m[1]))
const mine = (VISUAL_IDS as readonly string[]).filter((id) => /^[fi][456]-/.test(id))

const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const cleanNumbers = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const text = (c: HTMLElement) => (c.textContent ?? '').replace(/\u202f|\u2009/g, ' ')

describe('UC31 ch4–6: ids', () => {
  it('chapters 4 to 6 are on the site and every marker is implemented', () => {
    expect(markers.length).toBeGreaterThan(0)
    for (const id of markers) expect(VISUAL_IDS as readonly string[]).toContain(id)
  })
  it('every implemented id of chapters 4 to 6 appears in the chapters', () => {
    expect([...mine].sort()).toEqual([...new Set(markers)].sort())
  })
})

describe('UC31 ch4–6: every figure renders real numbers and exposes an accessible name', () => {
  for (const id of mine) {
    it(`${id} renders`, () => {
      const { container } = render(<UC31Visual id={id} />)
      clean(container)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"]').length).toBeGreaterThan(0)
      for (const svg of container.querySelectorAll('svg')) {
        if (svg.getAttribute('aria-hidden') !== 'true') expect(svg.getAttribute('aria-label') ?? '').not.toBe('')
      }
      if (id.startsWith('i')) expect(screen.getAllByRole('button', { name: /reset to defaults/i }).length).toBeGreaterThan(0)
    })
  }
})

describe('UC31 ch4 interactives', () => {
  it('i4-1 defaults and the step-zero example', () => {
    const { container } = render(<UC31Visual id="i4-1" />)
    expect(text(container)).toContain('3.150 mA')
    expect(text(container)).toContain('157.5')
    setField(/Step-zero offset/, '1')
    expect(text(container)).toContain('3.308 mA')
    expect(text(container)).toContain('165.4')
    expect(text(container)).toContain('+5.0 %')
    clean(container)
    click(/reset to defaults/i)
    expect(text(container)).toContain('3.150 mA')
  })
  it('i4-1 shows the no-base-current message', () => {
    const { container } = render(<UC31Visual id="i4-1" />)
    setField(/Step size/, '1')
    setField(/Selected step n/, '1')
    setField(/Step-zero offset/, '-2')
    expect(text(container)).toContain('This step carries no base current; beta is not defined')
    cleanNumbers(container)
  })
  it('i4-2 divider defaults, single resistor, fixed bias saturation', () => {
    const { container } = render(<UC31Visual id="i4-2" />)
    expect(text(container)).toContain('1.003 mA')
    expect(text(container)).toContain('7.17 V')
    expect(text(container)).toContain('8.18 V')
    expect(text(container)).toContain('0.067')
    expect(text(container)).toContain('1.18')
    fireEvent.click(screen.getByRole('button', { name: /Single R/ }))
    expect(text(container)).toContain('1.229 mA')
    expect(text(container)).toContain('6.65 V')
    expect(text(container)).toContain('0.914')
    fireEvent.click(screen.getByRole('button', { name: /^Fixed/ }))
    setField(/RB/, '10')
    expect(text(container)).toContain('saturated: base drive far exceeds what R_C allows')
    expect(text(container)).toContain('S not defined outside the active region')
    clean(container)
  })
  it('i4-2 cutoff wording', () => {
    const { container } = render(<UC31Visual id="i4-2" />)
    setField(/R1/, '1')
    setField(/R2/, '500')
    setField(/VBE/, '0.8')
    expect(text(container)).toContain('cut off: V_TH does not exceed V_BE')
    expect(text(container)).toContain('0.000 mA')
    clean(container)
  })
})

describe('UC31 ch5 interactives', () => {
  it('i5-1 default readouts and the optimum button', () => {
    const { container } = render(<UC31Visual id="i5-1" />)
    const t = text(container)
    expect(t).toContain('7.20 V')
    expect(t).toContain('6.800 kΩ')
    expect(t).toContain('6.80 V')
    expect(t).toContain('7.00 V')
    expect(t).toContain('limited by cutoff')
    expect(t).toContain('1.014 mA')
    click(/move to optimum/i)
    expect(text(container)).toContain('1.01')
    cleanNumbers(container)
    setField(/Q-point current/, '1.0137')
    expect(text(container)).toContain('limits equal (optimum)')
    cleanNumbers(container)
  })
  it('i5-1 saturation message and unbypassed', () => {
    const { container } = render(<UC31Visual id="i5-1" />)
    setField(/Q-point current/, '1.95')
    expect(text(container)).toContain('Q-point in saturation: no linear swing')
    clean(container)
    click(/reset to defaults/i)
    fireEvent.click(screen.getByRole('button', { name: /^Unbypassed/ }))
    expect(text(container)).toContain('7.800 kΩ')
    expect(text(container)).toContain('6.10 V')
  })
  it('i5-2 default readouts and the C_pi message', () => {
    const { container } = render(<UC31Visual id="i5-2" />)
    const t = text(container)
    expect(t).toContain('244.3')
    expect(t).toContain('244.4')
    expect(t).toContain('107.4 Hz')
    expect(t).toContain('120.3 Hz')
    expect(t).toContain('8.380 MHz')
    expect(t).toContain('636.7 pF')
    clean(container)
    setField(/fT/, '50')
    setField(/Cμ/, '10')
    expect(text(container)).not.toContain('Cμ is larger')
    click(/reset to defaults/i)
    setField(/Unbypassed emitter resistance/, '1000')
    expect(text(container)).toContain('all of R_E unbypassed: C_E has no effect')
    clean(container)
  })
})

describe('UC31 ch6 interactives', () => {
  it('i6-1 defaults, cutoff and clamp wording', () => {
    const { container } = render(<UC31Visual id="i6-1" />)
    expect(text(container)).toContain('3.863 mA')
    expect(text(container)).toContain('3.80 V')
    expect(text(container)).toContain('2.033 mS')
    setField(/VGS/, '-7')
    expect(text(container)).toContain('Cut off: I_D = 0')
    setField(/VGS/, '1')
    expect(screen.getAllByText(/Keep VGS between/).length).toBeGreaterThan(0)
    clean(container)
    click(/reset to defaults/i)
    setField(/VGS/, '-2')
    setField(/VDS/, '1')
    expect(text(container)).toContain('1.766 mA')
  })
  it('i6-2 defaults and the not-saturated wording', () => {
    const { container } = render(<UC31Visual id="i6-2" />)
    const t = text(container)
    expect(t).toContain('0.993 mA')
    expect(t).toContain('−3.873 V')
    expect(t).toContain('4.97 V')
    expect(t).toContain('1.93 V')
    setField(/RS/, '10')
    setField(/RD/, '20')
    setField(/VDD/, '5')
    expect(text(container)).toContain('Not saturated: the square law no longer applies; reduce R_D or R_S')
    clean(container)
  })
  it('i6-3 defaults, open channel and forward-bias warnings', () => {
    const { container } = render(<UC31Visual id="i6-3" />)
    const t = text(container)
    expect(t).toContain('322 Ω')
    expect(t).toContain('492 Ω')
    expect(t).toContain('0.9932 / 0.9896')
    expect(t).toContain('0.36 %')
    expect(t).toContain('−6.8 V')
    setField(/Gate level/, '-7')
    expect(text(container)).toContain('Switch opens at this signal level')
    expect(text(container)).toContain('open')
    setField(/Gate level/, '0')
    expect(text(container)).toContain('Gate forward biased')
    clean(container)
  })
})
