import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC12Visual from '../uc12'
import { VISUAL_IDS } from '../uc12-ids'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const type = (label: RegExp | string, value: string) => {
  const input = (screen.getAllByLabelText(label) as HTMLInputElement[]).find((i) => i.type === 'text')!
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const ids = [...VISUAL_IDS].filter((id) => /^[fi][456]-/.test(id))

describe('UC12 ch4–6 render', () => {
  it('covers all 18 ids', () => expect(ids).toHaveLength(18))
  it.each(ids)('%s renders a figure without NaN', (id) => {
    const { container } = render(<UC12Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    expect(container.querySelector('svg[role="img"]')).not.toBeNull()
    clean(container)
  })
})

describe('UC12 ch4 interactives', () => {
  it('i4-1 default readouts, off-scale, reset', () => {
    const { container } = render(<UC12Visual id="i4-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('3.000')
    expect(t()).toContain('200.0%')
    expect(t()).toContain('0.3333')
    expect(t()).toContain('0.6667')
    expect(t()).toContain('(1.3333, 2.0000)')
    expect(t()).toContain('(0.6667, 2.0000)')
    type(/Inflation g/, '100')
    expect(t()).toContain('500.0%')
    type(/γ_B/, '1')
    type(/γ_A/, '1')
    expect(t()).toContain('equal patience: transfers do not change R')
    type(/A's apples at date 2/, '0.5')
    type(/B's apples at date 2/, '0.5')
    expect(t()).toContain('negative real rate')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('(1.3333, 2.0000)')
  })
  it('i4-1 off-scale crossing', () => {
    const { container } = render(<UC12Visual id="i4-1" />)
    type(/γ_A/, '0.1')
    type(/γ_B/, '0.1')
    type(/Transfer τ/, '1')
    type(/A's apples at date 2/, '8')
    expect(container.textContent).toContain('R = ')
    clean(container)
  })
  it('i4-2 default loan, annual, zero rate', () => {
    const { container } = render(<UC12Visual id="i4-2" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('733.76')
    expect(t()).toContain('264,155.25')
    expect(t()).toContain('164,155.25')
    expect(t()).toContain('8.30%')
    expect(t()).toContain('666.67')
    expect(t()).toContain('99,932.90')
    click('Annual')
    expect(t()).toContain('8,882.74')
    click('Monthly')
    type(/Quoted annual rate/, '0')
    expect(t()).toContain('no interest: the balance falls in straight line')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('733.76')
  })
})

describe('UC12 ch5 interactives', () => {
  it('i5-1 defaults, arbitrage and warnings', () => {
    const { container } = render(<UC12Visual id="i5-1" />)
    const t = () => container.textContent ?? ''
    for (const s of ['0.991089', '0.962920', '0.916874', '0.854966', '0.779721', '5.102%', '9.650%', '+13,126.4']) expect(t()).toContain(s)
    type(/Quoted price q/, '0.9')
    expect(t()).toContain('buy the promise: profit')
    type(/Price P_2/, '85')
    expect(t()).toMatch(/zero prices increase with maturity|negative zero price/)
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('0.916874')
  })
  it('i5-1 negative zero price', () => {
    const { container } = render(<UC12Visual id="i5-1" />)
    // zero prices of 1.3 for the first four maturities, then a heavily coupon-laden bond at a low price
    for (const n of [1, 2, 3, 4]) {
      type(new RegExp(`Coupon c_${n} `), '0')
      type(new RegExp(`Price P_${n} `), '130')
    }
    type(/Coupon c_5/, '20')
    type(/Price P_5/, '80')
    expect(container.textContent).toContain('negative zero price: the bond prices admit arbitrage')
    clean(container)
  })
  it('i5-2 defaults, p = 8, p*', () => {
    const { container } = render(<UC12Visual id="i5-2" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('100.0000')
    expect(t()).toContain('93.9120')
    expect(t()).toContain('6.6710')
    expect(t()).toContain('1.3877')
    expect(t()).toContain('8.0586')
    expect(t()).not.toContain('bank would not lend')
    type(/Payment p/, '8')
    expect(t()).toContain('99.2723')
    expect(t()).toContain('−0.7277')
    expect(t()).toContain('present value of payments is not equal to the loan')
    click(/Set payment to p\*/)
    expect(t()).not.toContain('bank would not lend')
    type(/Rate r/, '0')
    expect(t()).toContain('3.3333')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('100.0000')
  })
})

describe('UC12 ch6 interactives', () => {
  it('i6-1 defaults, b = 1, no land, tax too high', () => {
    const { container } = render(<UC12Visual id="i6-1" />)
    const t = () => container.textContent ?? ''
    for (const s of ['0.5505', '81.6%', '2.01%', '0.551', '1.7753', '3.2247', '1.2247', '2.3926', '1 + r > n']) expect(t()).toContain(s)
    type(/Social Security transfer/, '1')
    for (const s of ['0.3820', '161.8%', '3.26%', '1.3820', '3.6180', '0.6180', '2.2361', '−0.6180']) expect(t()).toContain(s)
    type(/Land output/, '0')
    expect(t()).toContain('no land: p = 1/n is a root')
    type(/Land output/, '1')
    type(/Social Security transfer/, '3')
    expect(t()).toContain('the tax b/n exceeds the young')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('0.5505')
    expect(t()).not.toContain('the tax b/n exceeds')
  })
  it('i6-1 n = 2 check state', () => {
    const { container } = render(<UC12Visual id="i6-1" />)
    type(/Young per old/, '2')
    for (const s of ['0.2878', '247.5%', '4.24%', '3.0644', '2.7122']) expect(container.textContent).toContain(s)
  })
  it('i6-2 defaults, m = 1, m = 3, reset', () => {
    const { container } = render(<UC12Visual id="i6-2" />)
    const t = () => container.textContent ?? ''
    for (const s of ['0.4180', '0.9116', '139.2%', '9.7%', '2.95%', '0.31%', '1.2910', '2.0884', '0.3810', '2.6433', '2.0484', '2.3923', '1.0970']) expect(t()).toContain(s)
    type(/Size of the big generation/, '1')
    expect(t()).toContain('equal generations: the base economy')
    expect(t()).toContain('0.5505')
    type(/Size of the big generation/, '3')
    expect(t()).toContain('negative interest rate for one period; land price still finite because p_s p_b = 0.4170 < 1')
    expect(t()).toContain('−15.0%')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('0.4180')
  })
})
