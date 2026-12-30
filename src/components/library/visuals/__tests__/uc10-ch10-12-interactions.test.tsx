import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC10Visual from '../uc10'
import { VISUAL_IDS } from '../uc10-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined|\[object/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const check = (name: RegExp | string) => fireEvent.click(screen.getByRole('checkbox', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const has = (c: HTMLElement, ...parts: string[]) => {
  for (const t of parts) expect(c.textContent).toContain(t)
}
const IDS = VISUAL_IDS.filter((id) => /^[fi](10|11|12)-/.test(id))

describe('UC10 ch10–12 render', () => {
  it('lists 20 ids', () => expect(IDS.length).toBe(20))
  for (const id of IDS) {
    it(id, () => {
      const { container } = render(<UC10Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"]').length).toBeGreaterThan(0)
      noBad(container)
    })
  }
})

describe('UC10 ch10 interactives', () => {
  it('i10-1 defaults, q ≤ a message, reset', () => {
    const { container } = render(<UC10Visual id="i10-1" />)
    has(container, '25.00', '6.19 years', '48.0 million', '13.52 million/year', '6.34 years', '10.50 years', '1.41 years')
    setField(/Word-of-mouth strength/, '0.1')
    setField(/Advertising effectiveness/, '0.1')
    has(container, 'q is not larger than a: no reinforcing phase, the adoption rate falls from the start', 'no interior peak')
    noBad(container)
    click(/Reset/)
    has(container, '6.19 years')
    expect(container.textContent).not.toContain('no interior peak')
  })
  it('i10-2 defaults and notices', () => {
    const { container } = render(<UC10Visual id="i10-2" />)
    has(container, '8.58 at year 19.75', '63.50', '99.86', '88.38', '103.70')
    setField(/Reference price Pref/, '1500')
    setField(/Final price/, '1000')
    noBad(container)
    click(/Reset/)
    has(container, '8.58 at year 19.75')
    setField(/Reference price Pref/, '2400')
    has(container, 'Nobody willing at the start')
  })
})

describe('UC10 ch11 interactives', () => {
  it('i11-1 defaults, f = 0, floor, reset', () => {
    const { container } = render(<UC10Visual id="i11-1" />)
    has(container, '−0.4150', '4.3219', '$576.84', '$692.21', '0.75', '0.3846', '28.8 %')
    check(/cost floor/)
    has(container, '$719.15', 'not constant with floor')
    setField(/Cost reduction per doubling f/, '0')
    has(container, 'No learning: cost constant', '0.0000')
    noBad(container)
    click(/Reset/)
    has(container, '$576.84')
  })
  it('i11-2 defaults, shock, floors off, switches', () => {
    const { container } = render(<UC10Visual id="i11-2" />)
    has(container, '93.62', '235.30', '154.81', '11.88', '25.50 at 8.33')
    check(/price shock/)
    has(container, '1e9 (shock)', '89.28', '11.16', '227.91')
    check(/floor on potential adopters/)
    has(container, '10.46', '138.57', '−80.60')
    check(/floor on purchase rate/)
    has(container, '86.49', '−49.00', 'negative stock/flow')
    noBad(container)
    click(/Reset/)
    has(container, '93.62')
    check(/Switch for Exogenous Price/)
    has(container, '80.00')
    noBad(container)
  })
})

describe('UC10 ch12 interactives', () => {
  it('i12-1 defaults, dead start, switches, reset', () => {
    const { container } = render(<UC10Visual id="i12-1" />)
    has(container, '12.17 in 1986.7', '10.35 in 1990.4', '15.0 percent', '11.81', '$221', '0.878', '$1,606 million', '10.46')
    setField(/Reference price/, '2280')
    has(container, 'Dead start: reference price is not above the launch price')
    noBad(container)
    click(/Reset/)
    check(/Switch for Exogenous Price/)
    check(/Switch for Exogenous Purchase Rate/)
    check(/Switch for Exogenous Purchases/)
    noBad(container)
    click(/Reset/)
    has(container, '12.17 in 1986.7')
    setField(/Cost reduction per doubling/, '0')
    has(container, 'No local peak within 20 years')
  })
  it('i12-2 defaults, best fit, dead start', () => {
    const { container } = render(<UC10Visual id="i12-2" />)
    has(container, '1.758', '0.00581', '0.00596', '15.4', '$542')
    click(/Set to best fit/)
    has(container, '0.005')
    setField(/Reference price/, '2000')
    has(container, 'Dead start')
    noBad(container)
    click(/Reset/)
    has(container, '1.758')
  })
})
