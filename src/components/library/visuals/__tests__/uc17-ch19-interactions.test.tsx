import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC17Visual from '../uc17'
import { VISUAL_IDS } from '../uc17-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent ?? '').not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const has = (c: HTMLElement, ...t: string[]) => t.forEach((s) => expect(c.textContent).toContain(s))

describe('UC17 ch19: every id renders', () => {
  const ids = VISUAL_IDS.filter((i) => /^[fi]19-/.test(i))
  it('has 7 ids', () => expect(ids.length).toBe(7))
  for (const id of ids) {
    it(`${id} renders without NaN`, () => {
      const { container } = render(<UC17Visual id={id} />)
      expect(container.querySelector('svg')?.getAttribute('role')).toBe('img')
      noBad(container)
    })
  }
})

describe('UC17 ch19 interactives', () => {
  it('i19-1 policies, unraveling, capped subsidy, reset', () => {
    const { container } = render(<UC17Visual id="i19-1" />)
    has(container, '171.43', '0.1429', '28.6%', '20.00', '9.80', '10.20')
    click('Mandate')
    has(container, '100.00', '100.0%', '41.7%')
    click('Subsidy')
    has(container, '135.71', '85.71', '0.0714', '64.3%', '32.14')
    setField(/Subsidy s/, '300')
    has(container, 'Subsidy above the average claim is wasted', '100.00')
    noBad(container)
    click('None')
    setField(/Risk premium/, '0')
    has(container, 'Complete unraveling')
    noBad(container)
    click(/Reset/)
    has(container, '171.43')
    expect(container.textContent).not.toContain('Complete unraveling')
  })
  it('i19-2 defaults, kappa = 0, reset', () => {
    const { container } = render(<UC17Visual id="i19-2" />)
    has(container, '0.1150', '30.00', '3.90', '96.10', '9.3057', '0.45', '9.3167', '0.0110', '9.0000')
    setField(/Response/, '0')
    has(container, '0.90', '9.4868')
    noBad(container)
    click(/Reset/)
    has(container, '9.3167')
  })
})
