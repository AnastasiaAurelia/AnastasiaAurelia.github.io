import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC13Visual from '../uc13'
import { VISUAL_IDS } from '../uc13-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

const IDS = ['f7-1', 'f7-2', 'f7-3', 'i7-1', 'f7-4', 'i7-2', 'f8-1', 'i8-1', 'f8-2', 'f8-3', 'i8-2', 'f9-1', 'f9-2', 'i9-1', 'f9-3', 'f9-4', 'i9-2']

describe('UC13 ch7–9 — every id is registered and renders real numbers', () => {
  it('ids are in VISUAL_IDS', () => {
    for (const id of IDS) expect(VISUAL_IDS as readonly string[]).toContain(id)
  })
  for (const id of IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC13Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      noBad(container)
    })
  }
})

describe('UC13 ch7 interactives', () => {
  it('i7-1 defaults, perfect markets, negative threshold', () => {
    const { container } = render(<UC13Visual id="i7-1" />)
    for (const t of ['$60.00', '$80.00', '$56.00', 'Repurchase', '25.0%']) expect(container.textContent).toContain(t)
    click(/Perfect markets/)
    expect(container.textContent).toContain('All routes equal: payout form is irrelevant')
    noBad(container)
    setField(/Personal tax on dividends/, '10')
    setField(/Personal tax on capital gains/, '30')
    expect(container.textContent).toContain('Dividend beats retention even with no waste')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('25.0%')
  })
  it('i7-2 ratio defaults, fixed rule, reset', () => {
    const { container } = render(<UC13Visual id="i7-2" />)
    for (const t of ['295.1', '176.7', '59.9%', '118.5', '1,591.3', '2,565.8', '980.8', '−6.3', '−20.2', 'Surplus of 20.2', 'Debt would be repaid', 'balanced']) expect(container.textContent).toContain(t)
    click(/Fixed dollar dividend/)
    for (const t of ['266.9', '90.4%', '28.2', '1,501.0', '83.9', '70.0']) expect(container.textContent).toContain(t)
    setField(/Net margin/, '3')
    expect(container.textContent).toContain('Dividends exceed earnings: net worth falls')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('59.9%')
  })
})

describe('UC13 ch8 interactives', () => {
  it('i8-1 defaults, presets, empty stream', () => {
    const { container } = render(<UC13Visual id="i8-1" />)
    for (const t of ['0.19', '10.00% and 20.00%', '10.00% to 20.00%', 'IRR rule unreliable', 'NPV rule says accept']) expect(container.textContent).toContain(t)
    click(/Ordinary/)
    expect(container.textContent).toContain('reject')
    click(/Loan/)
    expect(container.textContent).toContain('20.00%')
    expect(container.textContent).toContain('IRR rule unreliable')
    noBad(container)
    for (const k of [0, 1]) setField(new RegExp(`C${k} \\(year`), '0')
    for (const k of [2, 3, 4, 5]) setField(new RegExp(`C${k} \\(year`), '0')
    expect(container.textContent).toContain('nonzero cash flow')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('10.00% and 20.00%')
  })
  it('i8-1 one-signed stream has no IRR', () => {
    const { container } = render(<UC13Visual id="i8-1" />)
    setField(/C0 \(year/, '100')
    setField(/C2 \(year/, '50')
    expect(container.textContent).toContain('none (cash flows never change sign)')
    noBad(container)
  })
  it('i8-2 defaults, zero debt beta, third firm, none included', () => {
    const { container } = render(<UC13Visual id="i8-2" />)
    for (const t of ['1.12', '9.60%', '1.24', '1.65 and 12.25%']) expect(container.textContent).toContain(t)
    fireEvent.click(within(screen.getByRole('group', { name: 'Set every debt beta to zero' })).getByRole('button', { name: 'On' }))
    for (const t of ['1.05', '9.25%']) expect(container.textContent).toContain(t)
    click(/Reset/)
    fireEvent.click(within(screen.getByRole('group', { name: 'Include firm C' })).getByRole('button', { name: 'On' }))
    for (const t of ['1.00', '8.98%']) expect(container.textContent).toContain(t)
    for (const f of ['A', 'B', 'C']) fireEvent.click(within(screen.getByRole('group', { name: `Include firm ${f}` })).getByRole('button', { name: 'Off' }))
    expect(container.textContent).toContain('Include at least one firm')
    noBad(container)
    fireEvent.click(within(screen.getByRole('group', { name: 'Include firm D' })).getByRole('button', { name: 'On' }))
    expect(container.textContent).toContain('needs D + E greater than 0')
    noBad(container)
  })
})

describe('UC13 ch9 interactives', () => {
  it('i9-1 defaults, constant D, no tax, all-equity', () => {
    const { container } = render(<UC13Visual id="i9-1" />)
    for (const t of ['0.880', '0.875', '0.885', '1.1714', '11.529%', '5.700%', '9.780%', '9.353%']) expect(container.textContent).toContain(t)
    click(/constant D$/)
    noBad(container)
    expect(container.textContent).toContain('k_A(1 − t·L)')
    click(/constant D\/V/)
    setField(/Project target D\/V/, '0.6')
    for (const t of ['1.9000', '15.900%', '8.925%']) expect(container.textContent).toContain(t)
    setField(/Project target D\/V/, '0')
    expect(container.textContent).toContain('All-equity: WACC = k_A')
    setField(/Tax rate t/, '0')
    expect(container.textContent).toContain('No taxes: both formulas agree')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('9.353%')
  })
  it('i9-2 defaults, D0 = 120, D0 = 0, undefined WACC', () => {
    const { container } = render(<UC13Visual id="i9-2" />)
    for (const t of ['146.105', '16.105', '146.493', '+0.388', '18.145%', '10.417%']) expect(container.textContent).toContain(t)
    setField(/Initial debt/, '120')
    for (const t of ['147.374', '27.374', '9.908%', '+0.513']) expect(container.textContent).toContain(t)
    setField(/Initial debt/, '0')
    expect(container.textContent).toContain('No tax shield: WACC = k_A every year')
    expect(container.textContent).toContain('12.000%')
    noBad(container)
    setField(/Initial debt/, '120')
    setField(/Asset cost of capital/, '20')
    setField(/Cost of debt/, '3')
    setField(/Tax rate/, '0')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('146.105')
  })
})
