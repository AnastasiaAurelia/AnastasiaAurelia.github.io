import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC07Visual from '../uc07'
import { VISUAL_IDS } from '../uc07-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const text = (c: HTMLElement) => (c.textContent ?? '').replace(/\s+/g, ' ')

describe('UC07 chapters 10–12: every figure and interactive renders', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi](10|11|12)-/.test(id))
  it('has 21 ids', () => expect(ids).toHaveLength(21))
  for (const id of ids) {
    it(`${id} renders without NaN`, () => {
      const { container } = render(<UC07Visual id={id} />)
      expect(container.querySelector('svg, table, figure')).not.toBeNull()
      noBad(container)
    })
  }
})

describe('i10-1 tour builder', () => {
  it('defaults: instance B, nearest neighbor 46, gap 17.9 %, two improving moves; first move → 44 and 2-optimal', () => {
    const { container } = render(<UC07Visual id="i10-1" />)
    let t = text(container)
    expect(t).toContain('46')
    expect(t).toContain('17.9%')
    expect(t).toMatch(/Improving moves\s*2/)
    click(/Apply first improving move/)
    t = text(container)
    expect(t).toContain('12.8%')
    expect(t).toContain('2-optimal')
    expect(t).toContain('46 → 44')
    click(/Undo/)
    expect(text(container)).toContain('17.9%')
    click(/Apply best move/)
    t = text(container)
    expect(t).toContain('2.6%')
    expect(t).toContain('46 → 40')
    noBad(container)
  })
  it('switching instance clears the tour and shows the worded state; build works again; reset restores', () => {
    const { container } = render(<UC07Visual id="i10-1" />)
    click('A')
    expect(text(container)).toContain('No tour yet: choose a construction method.')
    expect(screen.getByRole('button', { name: /Apply best move/ })).toBeDisabled()
    click(/Build tour/)
    expect(text(container)).toContain('48')
    click(/Clear tour/)
    expect(text(container)).toContain('No tour yet')
    click(/Reset/)
    expect(text(container)).toContain('17.9%')
    noBad(container)
  })
})

describe('i10-2 annealing', () => {
  it('defaults: p(4, 10) 0.6703, K 688, first below 5 % at iteration 201, T 1.3352', () => {
    const { container } = render(<UC07Visual id="i10-2" />)
    const t = text(container)
    expect(t).toContain('0.6703')
    expect(t).toContain('688')
    expect(t).toContain('201')
    expect(t).toContain('1.3352')
    noBad(container)
  })
  it('T_end above T0 shows the no-cooling message', () => {
    const { container } = render(<UC07Visual id="i10-2" />)
    setField(/Starting temperature/, '1')
    setField(/Stopping temperature/, '1')
    expect(text(container)).toContain('No cooling needed: T₀ is already below T_end.')
    noBad(container)
  })
})

describe('i11-1 airfare', () => {
  it('defaults: 400, 450, 385, refundable best, crossings 0.385 and 0.882', () => {
    const { container } = render(<UC07Visual id="i11-1" />)
    const t = text(container)
    expect(t).toContain('$400')
    expect(t).toContain('$450')
    expect(t).toContain('$385')
    expect(t).toContain('refundable')
    expect(t).toContain('0.385')
    expect(t).toContain('0.882')
    noBad(container)
  })
  it('a 200-dollar fee says the refund is never worth using and shows no crossing', () => {
    const { container } = render(<UC07Visual id="i11-1" />)
    setField(/Refund fee/, '200')
    expect(text(container)).toContain('Refund never worth using')
    expect(text(container)).toContain('no crossing in [0, 1]')
    noBad(container)
  })
})

describe('i11-2 value of a signal', () => {
  it('defaults: w0 0.496, EVWOI 0.000, EVII 0.080, EVPI 4.960', () => {
    const { container } = render(<UC07Visual id="i11-2" />)
    const t = text(container)
    expect(t).toContain('0.496')
    expect(t).toMatch(/EVWOI\$0\.000/)
    expect(t).toMatch(/EVII\$0\.080/)
    expect(t).toMatch(/EVPI\$4\.960/)
    noBad(container)
  })
  it('g = 1 says there is no uncertainty about the deck', () => {
    const { container } = render(<UC07Visual id="i11-2" />)
    setField(/Probability the deck is good/, '1')
    expect(text(container)).toContain('No uncertainty about the deck: EVII = 0.')
    noBad(container)
  })
})

describe('i12-1 host rules', () => {
  it('defaults 0.3333 / 0.6667; random host 0.5000; n = 10, k = 3 gives 0.1000 / 0.1500', () => {
    const { container } = render(<UC07Visual id="i12-1" />)
    let t = text(container)
    expect(t).toContain('0.3333')
    expect(t).toContain('0.6667')
    click(/Random host/)
    t = text(container)
    expect(t).toContain('0.5000')
    click(/Knowing host/)
    setField(/Number of doors/, '10')
    setField(/Doors opened/, '3')
    t = text(container)
    expect(t).toContain('0.1000')
    expect(t).toContain('0.1500')
    expect(screen.getByRole('button', { name: /Lazy host/ })).toBeDisabled()
    expect(t).toContain('defined for 3 doors only')
    noBad(container)
  })
  it('simulation is labelled as an estimate with its number of games', () => {
    const { container } = render(<UC07Visual id="i12-1" />)
    click(/Run simulation/)
    expect(text(container)).toMatch(/Estimate from 6,000 games/)
    noBad(container)
  })
})

describe('i12-2 prospect theory', () => {
  it('gains: V1 397.86, V2 310.68, sure amount; losses: gamble; all ones: indifferent', () => {
    const { container } = render(<UC07Visual id="i12-2" />)
    let t = text(container)
    expect(t).toContain('397.86')
    expect(t).toContain('310.68')
    expect(t).toContain('0.7117')
    expect(t).toContain('Choose the sure amount')
    click('Losses')
    t = text(container)
    expect(t).toContain('−895.19')
    expect(t).toContain('−761.08')
    expect(t).toContain('0.7749')
    expect(t).toContain('Choose the gamble')
    click('Gains')
    setField(/α/, '1')
    setField(/λ/, '1')
    setField(/γ for gains/, '1')
    expect(text(container)).toContain('indifferent: equal prospect values')
    click(/Reset/)
    expect(text(container)).toContain('Choose the sure amount')
    noBad(container)
  })
  it('zero prize gives the worded no-verdict state', () => {
    const { container } = render(<UC07Visual id="i12-2" />)
    setField(/Prize/, '0')
    expect(text(container)).toContain('Choose values greater than zero.')
    noBad(container)
  })
})
