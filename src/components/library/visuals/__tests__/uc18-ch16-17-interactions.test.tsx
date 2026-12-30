import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC18Visual from '../uc18'
import { VISUAL_IDS } from '../uc18-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const toggle = (group: RegExp | string, option: RegExp | string) => fireEvent.click(within(screen.getByRole('group', { name: group })).getByRole('button', { name: option }))
const has = (c: HTMLElement, ...t: string[]) => t.forEach((s) => expect(c.textContent).toContain(s))

describe('UC18 chapters 16–17 — every id renders', () => {
  it.each(VISUAL_IDS.filter((i) => /^[fi](16|17)-/.test(i)))('%s', (id) => {
    const { container } = render(<UC18Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    noBad(container)
  })
})

describe('UC18 i16-1', () => {
  it('defaults', () => {
    const { container } = render(<UC18Visual id="i16-1" />)
    has(container, '100.0', '10.00', '473.7', '76.3', '2.11', 'above 1: no run can make the factory insolvent', 'solvent after the run')
    noBad(container)
  })
  it('q = 0.70', () => {
    const { container } = render(<UC18Visual id="i16-1" />)
    setField(/Fire-sale price q/, '0.7')
    has(container, '-92.9'.replace('-', '−'), '0.26', 'insolvent after the run')
  })
  it('q = 1 and D >= A', () => {
    const { container } = render(<UC18Visual id="i16-1" />)
    setField(/Fire-sale price q/, '1')
    has(container, 'no fire-sale discount: the factory cannot fail from a run')
    noBad(container)
    click(/Reset/)
    setField(/Commercial paper D/, '1000')
    has(container, 'the factory is already insolvent before any run (E0 is not positive)')
    noBad(container)
  })
  it('exactly on the edge', () => {
    const { container } = render(<UC18Visual id="i16-1" />)
    setField(/Fire-sale price q/, '0.9')
    setField(/Not rolled over/, '1')
    has(container, 'exactly on the edge: only a complete refusal exhausts equity', '1.00')
  })
})

describe('UC18 i16-2', () => {
  it('defaults and order B', () => {
    const { container } = render(<UC18Visual id="i16-2" />)
    has(container, '100.0', '5.00', '19.00', '45.00', '47.4%', '50.00', '24.8%')
    toggle(/Order of sale/, /protect securities/)
    has(container, '21.50', '67.7%')
    noBad(container)
  })
  it('reference values', () => {
    const { container } = render(<UC18Visual id="i16-2" />)
    setField(/Initial leverage/, '12.5')
    setField(/Initial capital K/, '16')
    setField(/Fall in asset values/, '3')
    has(container, '19.40', '69.00')
    noBad(container)
  })
  it('edge cases', () => {
    const { container } = render(<UC18Visual id="i16-2" />)
    setField(/Fall in asset values/, '0')
    has(container, 'no loss, no forced sale')
    setField(/Fall in asset values/, '10')
    has(container, 'capital wiped out: the bank is insolvent, no repair by selling is possible')
    noBad(container)
    click(/Reset/)
    setField(/Loans as a share/, '100')
    has(container, 'only one asset class')
    setField(/Loans as a share/, '0')
    noBad(container)
    click(/Reset/)
    setField(/Loans as a share/, '20')
    toggle(/Order of sale/, /protect securities/)
    has(container, 'loan book exhausted', '100.0%')
    noBad(container)
  })
})

describe('UC18 i17-1', () => {
  it('defaults', () => {
    const { container } = render(<UC18Visual id="i17-1" />)
    has(container, '4.000', '2.000', '1.600', '0.400', '52')
    noBad(container)
  })
  it('step, steady state, horizon', () => {
    const { container } = render(<UC18Visual id="i17-1" />)
    click(/^Step$/)
    has(container, 'period t = 1 of 60', '1.098')
    setField(/Initial capital k0/, '4')
    has(container, 'already at the steady state', '0 periods')
    click(/Reset/)
    has(container, 'period t = 0 of 60', '52')
    setField(/Saving rate s/, '0.99')
    setField(/Depreciation/, '0.01')
    setField(/Population growth/, '0')
    setField(/Capital exponent/, '0.9')
    noBad(container)
  })
})

describe('UC18 i17-2', () => {
  it('defaults', () => {
    const { container } = render(<UC18Visual id="i17-2" />)
    has(container, '0.50', '1.600', '2.500', '1.000', '11')
    noBad(container)
  })
  it('from above, never, no change', () => {
    const { container } = render(<UC18Visual id="i17-2" />)
    setField(/Old saving rate/, '0.8')
    has(container, '4.000', 'from t = 0')
    setField(/Old saving rate/, '0.5')
    setField(/New saving rate/, '0.2')
    has(container, 'never')
    setField(/New saving rate/, '0.5')
    has(container, 'no change')
    noBad(container)
  })
})
