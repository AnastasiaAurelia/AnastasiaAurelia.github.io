import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC31Visual from '../uc31'
import { VISUAL_IDS } from '../uc31-ids'

afterEach(cleanup)

const chapters = import.meta.glob('/src/content/library/uc31/0[789]-*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const markers = Object.values(chapters).flatMap((md) => [...md.matchAll(/<!--\s*visual:([a-z0-9-]+)\s*-->/g)].map((m) => m[1]))
const mine = (VISUAL_IDS as readonly string[]).filter((id) => /^[fi][789]-/.test(id))

const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const text = (c: HTMLElement) => (c.textContent ?? '').replace(/\u202f|\u2009/g, ' ')

describe('UC31 ch7–9: ids', () => {
  it('chapters 7 to 9 are on the site and every marker is implemented', () => {
    expect(markers.length).toBeGreaterThan(0)
    for (const id of markers) expect(VISUAL_IDS as readonly string[]).toContain(id)
  })
  it('every implemented id of chapters 7 to 9 appears in the chapters', () => {
    expect([...mine].sort()).toEqual([...new Set(markers)].sort())
  })
})

describe('UC31 ch7–9: every figure renders real numbers and exposes an accessible name', () => {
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

describe('UC31 ch7 interactives', () => {
  it('i7-1 defaults, bare pair and the current-source tail', () => {
    const { container } = render(<UC31Visual id="i7-1" />)
    expect(text(container)).toContain('0.4788 mA')
    expect(text(container)).toContain('0.4598 mA')
    expect(text(container)).toContain('0.0190 mA')
    expect(text(container)).toContain('−11.42')
    expect(text(container)).toContain('−0.3931')
    expect(text(container)).toContain('29.3 dB')
    setField(/Emitter resistor/, '0')
    expect(text(container)).toContain('bare pair: linear only for |v_d| below about 9 mV')
    fireEvent.click(screen.getByRole('button', { name: /transistor current source/i }))
    expect(text(container)).toContain('−0.00203')
    expect(text(container)).toContain('94.4 dB')
    setField(/Differential input/, '150')
    expect(text(container)).toContain('< 0.01 mA')
    clean(container)
    click(/reset to defaults/i)
    expect(text(container)).toContain('0.4788 mA')
  })
  it('i7-2 defaults, feedback and quiescent current', () => {
    const { container } = render(<UC31Visual id="i7-2" />)
    expect(text(container)).toContain('feedback off: the output stage is driven directly')
    expect(text(container)).toContain('4.8 %')
    expect(text(container)).toContain('0.866 V')
    expect(text(container)).toContain('5.6 %')
    expect(text(container)).toContain('62.9 mW')
    fireEvent.click(screen.getByRole('checkbox', { name: /feedback on/i }))
    expect(text(container)).toContain('0.097 %')
    expect(text(container)).toContain('0.977 V')
    fireEvent.click(screen.getByRole('checkbox', { name: /feedback on/i }))
    setField(/Quiescent current/, '5')
    expect(text(container)).toContain('0.067 %')
    setField(/Drive peak/, '9')
    expect(text(container)).toContain('56.9 %')
    clean(container)
    click(/reset to defaults/i)
    expect(text(container)).toContain('4.8 %')
  })
})

describe('UC31 ch8 interactives', () => {
  it('i8-1 defaults, inverting, follower and edge warnings', () => {
    const { container } = render(<UC31Visual id="i8-1" />)
    for (const s of ['0.01000', '99.9001', '−0.0999 %', '10.0 µV', '0.000999', '2.00 GΩ', '74.9 mΩ', '60.0 dB', '1001']) expect(text(container)).toContain(s)
    fireEvent.click(screen.getByRole('button', { name: /^inverting$/i }))
    expect(text(container)).toContain('−98.9011')
    expect(text(container)).toContain('−99.00')
    expect(text(container)).toContain('1.00 kΩ')
    setField(/^R2/, '0')
    expect(text(container)).toContain('gain 0: output held at 0 V')
    expect(text(container)).toContain('n/a')
    fireEvent.click(screen.getByRole('button', { name: /non-inverting/i }))
    expect(text(container)).toContain('follower: β = 1, G_id = 1')
    setField(/Open-loop gain/, '10')
    setField(/^R2/, '1000')
    expect(text(container)).toContain('loop gain below 1: feedback no longer dominates; golden rules do not apply')
    clean(container)
    click(/reset to defaults/i)
    expect(text(container)).toContain('99.9001')
  })
  it('i8-1 warns when a 0.1 V input would saturate the output', () => {
    const { container } = render(<UC31Visual id="i8-1" />)
    setField(/^R1/, '0.1')
    setField(/^R2/, '999')
    expect(text(container)).toContain('a 0.1 V input would saturate the output')
  })
  it('i8-2 defaults and edge notes', () => {
    const { container } = render(<UC31Visual id="i8-2" />)
    for (const s of ['408.3', '−59.17 %', '9.90099', '9.7609', '−1.41 %', '101.0', '1.013 V']) expect(text(container)).toContain(s)
    setField(/Output level/, '12.9')
    expect(text(container)).toContain('output near saturation')
    expect(text(container)).toContain('15.33')
    setField(/Small-signal gain/, '10')
    setField(/Target gain/, '100')
    expect(text(container)).toContain('requested gain exceeds open-loop gain: loop gain below 1')
    clean(container)
    click(/reset to defaults/i)
    expect(text(container)).toContain('408.3')
  })
})

describe('UC31 ch9 interactives', () => {
  it('i9-1 defaults, status text and empty input', () => {
    const { container } = render(<UC31Visual id="i9-1" />)
    for (const s of ['482.3 Hz', '20.73', '0.4817', '−6.34 dB', '87.24°', '0.4823', '−0.12 %', 'Integrating: lag at least 85 degrees']) expect(text(container)).toContain(s)
    setField(/Test frequency/, '1000')
    expect(text(container)).toContain('Not integrating: move the test frequency above 10 f_HI or reduce Rf C')
    setField(/Test frequency/, '100')
    expect(text(container)).toContain('Amplifier region: gain is about Rf/Rin')
    setField(/Test frequency/, '')
    expect(text(container)).toContain('enter a positive value')
    clean(container)
    click(/reset to defaults/i)
    expect(text(container)).toContain('Integrating: lag at least 85 degrees')
  })
  it('i9-2 defaults, compliance limit and reset', () => {
    const { container } = render(<UC31Visual id="i9-2" />)
    for (const s of ['10.00 V', '100.00 mA', '99.01 mA', '−5.10 V', '10.10 V', '1.00 W', '200 Ω', 'Within compliance']) expect(text(container)).toContain(s)
    setField(/^R_L/, '500')
    expect(text(container)).toContain('not controlled')
    expect(text(container)).toContain('Out of compliance: transistor saturates, current is no longer set by V_IN')
    setField(/^R_L/, '0')
    expect(text(container)).toContain('−15.00 V')
    clean(container)
    click(/reset to defaults/i)
    expect(text(container)).toContain('99.01 mA')
  })
})
