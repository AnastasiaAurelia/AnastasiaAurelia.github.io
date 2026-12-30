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

describe('UC18 chapters 13–15 — every id renders', () => {
  it.each(VISUAL_IDS.filter((i) => /^[fi](13|14|15)-/.test(i)))('%s', (id) => {
    const { container } = render(<UC18Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    noBad(container)
  })
})

describe('UC18 ch13 — f13-2, f13-3 printed numbers', () => {
  it('f13-2 summary line', () => {
    const { container } = render(<UC18Visual id="f13-2" />)
    has(container, 'Y: 975 to 1025.24; i: 5.00% to 7.51%; E: 1.0000 to 1.0239')
  })
  it('f13-3 table', () => {
    const { container } = render(<UC18Visual id="f13-3" />)
    has(container, '+50.24', '+125.00', '+59.81', '−20.1', '−50.00', '7.51%', '2.99%', '4.00%', '0.9904')
  })
})

describe('UC18 ch13 interactive i13-1', () => {
  it('defaults', () => {
    const { container } = render(<UC18Visual id="i13-1" />)
    has(container, '975.0', '5.00%', '1.0000', '175.0', 'central bank choice', '2.5')
    noBad(container)
  })
  it('float: G = 250 gives Y = 1025.2; peg: Y = 1100.0, M forced to 200.0', () => {
    const { container } = render(<UC18Visual id="i13-1" />)
    setField(/Government spending G/, '250')
    has(container, '1025.2', '7.51%', '1.0239')
    toggle(/Exchange-rate regime/, /Fixed/)
    has(container, '1100.0', '125.0', '200.0', 'forced by the peg', '25.0')
    noBad(container)
  })
  it('peg: negative money supply message; reset', () => {
    const { container } = render(<UC18Visual id="i13-1" />)
    toggle(/Exchange-rate regime/, /Fixed/)
    setField(/Expected exchange rate/, '0.8')
    setField(/Peg level/, '0.8')
    setField(/Peg level/, '1.2')
    has(container, 'peg cannot be defended in this model: required money supply is negative')
    noBad(container)
    click(/Reset/)
    has(container, '975.0', 'central bank choice')
  })
  it('i < 0 note', () => {
    const { container } = render(<UC18Visual id="i13-1" />)
    toggle(/Exchange-rate regime/, /Fixed/)
    setField(/Peg level/, '0.8')
    has(container, 'interest rate below zero: outside the range of this model')
    noBad(container)
  })
})

describe('UC18 ch13 interactive i13-2', () => {
  it('defaults at E^e = 0.95', () => {
    const { container } = render(<UC18Visual id="i13-2" />)
    has(container, '10.53%', '836.8', '-138.2'.replace('-', '−'), '125.3', '1000.0', '180.0')
    noBad(container)
  })
  it('E^e = 0.8 shows the negative-money message; E^e = 1 equals the baseline', () => {
    const { container } = render(<UC18Visual id="i13-2" />)
    setField(/Expected exchange rate/, '0.8')
    has(container, 'peg cannot be defended in this model: required money supply is negative')
    setField(/Expected exchange rate/, '1')
    has(container, '975.0')
    expect(container.textContent).not.toContain('peg cannot be defended')
    noBad(container)
  })
})

describe('UC18 ch14 interactive i14-1', () => {
  it('defaults', () => {
    const { container } = render(<UC18Visual id="i14-1" />)
    has(container, '110.00', '290.00', '148.54', '1.46', 'Ricardian: consumption independent of T1')
    noBad(container)
  })
  it('constraint ON and T1 = 60: C1 = 140.00, C2 = 157.50', () => {
    const { container } = render(<UC18Visual id="i14-1" />)
    toggle(/Borrowing constraint/, 'On')
    setField(/Period-1 tax T1/, '60')
    has(container, '140.00', '157.50', '52.50', 'Borrowing constraint binds: C1 = disposable income', 'government lends')
    noBad(container)
  })
  it('short horizon shows T3 and the status line', () => {
    const { container } = render(<UC18Visual id="i14-1" />)
    toggle(/Short horizon/, 'On')
    setField(/Period-1 tax T1/, '30')
    has(container, '22.05', 'Short horizon: deferred taxes PV = B1 shifted to next generation')
    noBad(container)
  })
  it('infeasible wealth', () => {
    const { container } = render(<UC18Visual id="i14-1" />)
    setField(/Income Y1/, '100')
    setField(/Income Y2/, '100')
    setField(/Period-1 tax T1/, '120')
    setField(/Government spending G1/, '100')
    setField(/Government spending G2/, '100')
    has(container, 'After-tax wealth is not positive')
    noBad(container)
    click(/Reset/)
    has(container, '148.54')
  })
  it('r = 0 works', () => {
    const { container } = render(<UC18Visual id="i14-1" />)
    setField(/Interest rate r/, '0')
    has(container, '148.50')
    noBad(container)
  })
})

describe('UC18 ch14 interactive i14-2', () => {
  it('defaults', () => {
    const { container } = render(<UC18Visual id="i14-2" />)
    has(container, '119.6%', '1.00980', 'none: r > g with a deficit, the ratio rises without bound', 'primary surplus of 0.78% of GDP', '+39.6')
    noBad(container)
  })
  it('exercise values and edge cases', () => {
    const { container } = render(<UC18Visual id="i14-2" />)
    setField(/Initial ratio b0/, '40')
    setField(/Primary deficit d/, '4')
    setField(/Real interest rate r/, '3')
    setField(/Growth rate g/, '3')
    has(container, '80.0%', 'a = 1: the ratio changes by exactly d each year')
    setField(/Real interest rate r/, '5')
    has(container, '92.2%')
    toggle(/Law of motion/, /Approximate/)
    noBad(container)
    click(/Reset/)
    has(container, '119.6%')
  })
  it('stable, tipping and explosive', () => {
    const { container } = render(<UC18Visual id="i14-2" />)
    setField(/Real interest rate r/, '1')
    has(container, 'stable')
    setField(/Real interest rate r/, '6')
    setField(/Primary deficit d/, '-3')
    has(container, 'is a tipping point: paths above it explode')
    setField(/Real interest rate r/, '15')
    setField(/Growth rate g/, '-5')
    setField(/Horizon N/, '60')
    setField(/Initial ratio b0/, '250')
    setField(/Primary deficit d/, '10')
    has(container, 'ratio exceeds 1000% of GDP: explosive path')
    noBad(container)
  })
})

describe('UC18 ch15 interactive i15-1', () => {
  it('defaults', () => {
    const { container } = render(<UC18Visual id="i15-1" />)
    has(container, '2.00%', '102.00', '12.00', '3.00%', '18.00', '27.00', '6.00', '9.00', 'private sector surprised by 2.00 points')
    noBad(container)
  })
  it('π^e = 3 confirms expectations; equilibrium button; reset', () => {
    const { container } = render(<UC18Visual id="i15-1" />)
    setField(/Expected inflation/, '3')
    has(container, 'expectations confirmed', '100.00')
    click(/Reset/)
    click(/Set π\^e to the equilibrium/)
    has(container, 'expectations confirmed')
  })
  it('reference values: a = 8; a = 1, b = 2, K = 5', () => {
    const { container } = render(<UC18Visual id="i15-1" />)
    setField(/Weight on inflation/, '8')
    has(container, '0.75%', '16.00', '20.25')
    click(/Reset/)
    setField(/Weight on inflation/, '1')
    setField(/Output per point of surprise/, '2')
    setField(/Output-target gap/, '5')
    has(container, '10.00%', '2.50', '12.50', '62.50', '104.00')
    noBad(container)
  })
  it('K = 0, and equilibrium beyond the slider range', () => {
    const { container } = render(<UC18Visual id="i15-1" />)
    setField(/Output-target gap/, '0')
    has(container, 'no temptation: commitment is time consistent', '0.00')
    noBad(container)
    click(/Reset/)
    setField(/Weight on inflation/, '0.25')
    setField(/Output per point of surprise/, '3')
    setField(/Output-target gap/, '10')
    has(container, 'exceeds the slider range', 'off scale')
    click(/Set π\^e to the equilibrium/)
    noBad(container)
  })
})

describe('UC18 ch15 interactive i15-2', () => {
  it('defaults', () => {
    const { container } = render(<UC18Visual id="i15-2" />)
    has(container, '4.00%', '5.00%', '-3.00%'.replace('-', '−'), '-11.00'.replace('-', '−'), 'outside the plotted range', 'γ > 1: the real rate rises with expected inflation')
    noBad(container)
  })
  it('reference values', () => {
    const { container } = render(<UC18Visual id="i15-2" />)
    setField(/Expected inflation/, '1')
    setField(/Output gap g/, '-6')
    has(container, '−0.50%', '0.00%', '0.50', '−1.00%')
    click(/Reset/)
    setField(/Inflation target/, '4')
    setField(/Expected inflation/, '4')
    setField(/Output gap g/, '-10')
    has(container, '1.00%', '−3.00%')
    noBad(container)
  })
  it('δ = 0, γ = 1 and exactly at the floor', () => {
    const { container } = render(<UC18Visual id="i15-2" />)
    setField(/Weight on output gap/, '0')
    has(container, 'the floor never binds')
    setField(/Weight on inflation gap/, '1')
    has(container, 'γ = 1: the real rate does not respond to expected inflation')
    click(/Reset/)
    setField(/Expected inflation/, '-2')
    has(container, 'deflation expected: the floor keeps the real rate above zero')
    noBad(container)
  })
})
