import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC31Visual from '../uc31'
import { VISUAL_IDS } from '../uc31-ids'

afterEach(cleanup)

const chapters = import.meta.glob('/src/content/library/uc31/13-*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const markers = Object.values(chapters).flatMap((md) => [...md.matchAll(/<!--\s*visual:([a-z0-9-]+)\s*-->/g)].map((m) => m[1]))
const mine = (VISUAL_IDS as readonly string[]).filter((id) => /^[fi]13-/.test(id))

const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const text = (c: HTMLElement) => (c.textContent ?? '').replace(/\u202f|\u2009/g, ' ')

describe('UC31 ch13: ids', () => {
  it('chapter 13 is on the site and every marker is implemented', () => {
    expect(markers.length).toBeGreaterThan(0)
    for (const id of markers) expect(VISUAL_IDS as readonly string[]).toContain(id)
  })
  it('every implemented id of chapter 13 appears in the chapter', () => {
    expect([...mine].sort()).toEqual([...new Set(markers)].sort())
  })
})

describe('UC31 ch13: every figure renders real numbers and exposes an accessible name', () => {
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

describe('UC31 ch13 interactives', () => {
  it('i13-1 defaults and switching capacitor B off', () => {
    const { container } = render(<UC31Visual id="i13-1" />)
    const t = text(container)
    expect(t).toContain('112.5 kHz')
    expect(t).toContain('4.109 MHz')
    expect(t).toContain('0.816 Ω at 2.63 MHz')
    expect(t).toContain('0.173 Ω')
    fireEvent.click(screen.getByRole('checkbox', { name: /capacitor B in parallel/i }))
    expect(text(container)).toContain('no parallel peak')
    clean(container)
  })
  it('i13-1 coincident resonances and reset', () => {
    const { container } = render(<UC31Visual id="i13-1" />)
    setField(/^C_A/, '1')
    setField(/^ESL_A/, '1')
    setField(/^C_B/, '1000')
    setField(/^ESL_B/, '1')
    expect(text(container)).toContain('resonances nearly coincide; no distinct peak')
    clean(container)
    fireEvent.click(screen.getByRole('button', { name: /reset to defaults/i }))
    expect(text(container)).toContain('0.816 Ω at 2.63 MHz')
  })
  it('i13-2 defaults, star ground preset and zero resistance', () => {
    const { container } = render(<UC31Visual id="i13-2" />)
    let t = text(container)
    expect(t).toContain('100.0 mV')
    expect(t).toContain('x10.0')
    expect(t).toContain('+20.0 dB')
    expect(t).toContain('error exceeds signal')
    fireEvent.click(screen.getByRole('button', { name: /star ground/i }))
    t = text(container)
    expect(t).toContain('0.2 mV')
    expect(t).toContain('x0.020')
    expect(t).toContain('−34.0 dB')
    expect(t).toContain('error below signal')
    setField(/^R_shared/, '0')
    t = text(container)
    expect(t).toContain('no shared resistance: error 0')
    expect(t).not.toMatch(/dB/)
    clean(container)
  })
})
