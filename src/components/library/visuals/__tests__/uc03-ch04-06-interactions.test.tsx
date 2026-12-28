import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC03Visual from '../uc03'
import { VISUAL_IDS } from '../uc03-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const has = (c: HTMLElement, ...parts: string[]) => {
  for (const t of parts) expect(c.textContent).toContain(t)
}

describe('UC03 ch04–06 — every id renders real numbers', () => {
  for (const id of VISUAL_IDS.filter((v) => /^[fi][456]-/.test(v))) {
    it(`${id} renders`, () => {
      const { container } = render(<UC03Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      noBad(container)
    })
  }
})

describe('UC03 ch04 — interactives', () => {
  it('i4-1 defaults, methods, tally, collapsed intervals, reset', () => {
    const { container } = render(<UC03Visual id="i4-1" />)
    has(container, '0.9347', '(asymptotic)', '0.0000') // 0.0000 = degenerate prob 0.7^50 + 0.3^50
    click(/Draw 100 more/)
    has(container, '200')
    click(/Draw 1$/)
    has(container, '201')
    click(/Conservative/)
    has(container, '0.9567')
    click(/Hoeffding/)
    has(container, '0.9969', '(valid for every n)')
    click(/Plug-in/)
    setField(/True p/, '0.03')
    setField(/Sample size/, '20')
    has(container, '0.5438', 'collapsed to a point')
    noBad(container)
    click(/New seed/)
    click(/Reset/)
    has(container, '0.9347')
    noBad(container)
  }, 30000) // heavy render/sampling: exceeds the 5 s default when the machine is loaded
  it('i4-2 defaults, switches, no method selected, length panel', () => {
    const { container } = render(<UC03Visual id="i4-2" />)
    has(container, '0.9906', '0.9283', '0.9047', '0.3016', '0.2385', '0.2425', '0.3958', '0.9857', '0.9425', '0.331')
    setField(/Sample size/, '400')
    has(container, '0.9853', '0.9476', '0.9460')
    click(/Reset/)
    for (const name of [/Conservative/, /Solve for p/, /Plug-in/, /Hoeffding/]) fireEvent.click(screen.getByRole('checkbox', { name }))
    has(container, 'Select at least one interval')
    noBad(container)
    fireEvent.click(screen.getByRole('checkbox', { name: /Plug-in/ }))
    fireEvent.click(screen.getByRole('checkbox', { name: /Show length panel/ }))
    has(container, 'Expected length of the interval')
    setField(/Readout point/, '0.5')
    noBad(container)
  })
})

describe('UC03 ch05 — interactives', () => {
  it('i5-1 families, preset, swap, identical', () => {
    const { container } = render(<UC03Visual id="i5-1" />)
    has(container, '0.4000', '0.5108', '0.3681', '0.5054', '0.4290', '{0}')
    click(/Swap P and Q/)
    has(container, '{1}')
    click(/Poisson/)
    has(container, '0.4386', '0.6137', '0.7726', '{0, 1, 2}')
    click(/Gaussian/)
    has(container, '0.3829', '0.5000', '(−∞, 0.500)')
    click(/Unequal variances/)
    has(container, '0.3227', '0.3181', '0.8069', '(−1.360, 1.360)')
    setField(/Standard deviation s₂/, '1')
    has(container, 'P = Q: total variation and both divergences are 0', 'empty')
    setField(/Standard deviation s₁ of P/, '0.2')
    setField(/Standard deviation s₂/, '5')
    has(container, '> 99.9999')
    noBad(container)
    click(/Reset/)
    has(container, '0.5108')
  })
  it('i5-2 defaults, jump to the maximum, extreme theta, reset', () => {
    const { container } = render(<UC03Visual id="i5-2" />)
    has(container, '7.16e-7', '1.99e-4', '277.3', '−14.1497', '2.500', '0.3683, 0.2661, 0.1497, 0.0283, 0.0017')
    click(/Jump to the maximum/)
    has(container, '1.0')
    setField(/Mean θ/, '7')
    noBad(container)
    click(/Reset/)
    has(container, '277.3')
  })
})

describe('UC03 ch06 — interactives', () => {
  it('i6-1 defaults, every model, uniform notes, reset', () => {
    const { container } = render(<UC03Visual id="i6-1" />)
    has(container, '0.2100', '0.0648')
    click(/Poisson/)
    has(container, '4.0000')
    click(/Exponential/)
    has(container, '0.1600')
    click(/Uniform/)
    has(container, 'Theorem 6.9 does not apply', 'not defined', '0.0185')
    setField(/Sample size/, '2000')
    noBad(container)
    click(/Bernoulli/)
    setField(/Success probability/, '0.02')
    setField(/Sample size/, '5')
    has(container, 'degenerate intervals:')
    noBad(container)
    click(/Resample/)
    click(/Reset/)
    has(container, '0.2100')
  })
  it('i6-2 defaults, scaling, edge notes, reset', () => {
    const { container } = render(<UC03Visual id="i6-2" />)
    has(container, '1.0000', '0.3679', '0.5820', '1.7183', '1.5936', '0.6476', '58.2')
    setField(/Rate λ/, '2')
    has(container, '1.0000', '0.5820') // u is kept fixed
    has(container, '0.7968') // z* = 1.5936 / 2
    setField(/Threshold z/, '0.005')
    has(container, 'almost everyone answers yes')
    setField(/Threshold z/, '4')
    has(container, 'almost everyone answers no')
    noBad(container)
    click(/Show the second plot/)
    click(/Reset/)
    has(container, '0.5820')
  })
})
