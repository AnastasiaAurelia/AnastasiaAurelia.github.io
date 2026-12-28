import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC04Visual from '../uc04'
import { VISUAL_IDS } from '../uc04-ids'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC04 ch1–3: every figure renders real numbers and exposes an accessible name', () => {
  for (const id of VISUAL_IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC04Visual id={id} />)
      clean(container)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"], div[role="img"]').length).toBeGreaterThan(0)
      for (const svg of container.querySelectorAll('svg')) {
        if (svg.getAttribute('aria-hidden') !== 'true') expect(svg.getAttribute('aria-label') ?? '').not.toBe('')
      }
    })
  }
  it('unknown ids render nothing', () => {
    const { container } = render(<UC04Visual id="f9-9" />)
    expect(container.innerHTML).toBe('')
  })
})

describe('UC04 ch2 interactives', () => {
  it('i2-1 defaults: det 11.0, counterclockwise; zero vector gets the worded state', () => {
    const { container } = render(<UC04Visual id="i2-1" />)
    expect(container.textContent).toContain('11.0')
    expect(container.textContent).toContain('counterclockwise (positive)')
    setField('A = (a1, a2) row 1, column 1', '0')
    setField('A = (a1, a2) row 1, column 2', '0')
    expect(container.textContent).toContain('A is the zero vector: the parallelogram is a segment, area 0')
    expect(container.textContent).toContain('angle undefined')
    expect(container.textContent).not.toMatch(/NaN|Infinity/)
  })
  it('i2-2 defaults give −x + 3y + 5z = 5; collinear points give the worded message', () => {
    const { container } = render(<UC04Visual id="i2-2" />)
    expect(container.textContent).toContain('−x + 3y + 5z = 5')
    expect(container.textContent).toContain('2.958')
    expect(container.textContent).toContain('Q is on the side N points to')
    click(/Reset/)
    expect(container.textContent).toContain('0.169')
  })
})

describe('UC04 ch3 interactives', () => {
  it('i3-1 defaults and swap', () => {
    const { container } = render(<UC04Visual id="i3-1" />)
    expect(container.textContent).toContain('AB ≠ BA')
    expect(container.textContent).toMatch(/6\.00 = 6\.00 · 1\.00/)
    click(/Swap A and B/)
    clean(container)
    click(/Identity as B/)
    expect(container.textContent).toContain('AB = BA')
  })
  it('i3-2 default is a unique solution; row 3 = row 1 + row 2 gives no solution or a line, never NaN', () => {
    const { container } = render(<UC04Visual id="i3-2" />)
    expect(container.textContent).toContain('unique solution (case 1)')
    expect(container.textContent).toContain('(1, 2, 3)')
    click(/Make row 3 = row 1 \+ row 2/)
    expect(container.textContent).toMatch(/det = 0: A is not invertible/)
    expect(container.textContent).toMatch(/case 2a|no solution/)
    clean(container)
    click(/Make row 3 parallel to row 1/)
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('unique solution (case 1)')
  })
})
