import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC09Visual from '../uc09'
import { VISUAL_IDS } from '../uc09-ids'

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

describe('UC09 ch01–03 — every id renders real numbers', () => {
  for (const id of VISUAL_IDS) {
    it(`${id} renders inside a figure`, () => {
      const { container } = render(<UC09Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      noBad(container)
    })
  }
})

describe('UC09 ch01 — interactives', () => {
  it('i1-1 defaults, presets, zero weights, a > b, reset', () => {
    const { container } = render(<UC09Visual id="i1-1" />)
    has(container, '2.6300', '8.8300', '1.9131', '1.3831', '0.7000')
    click(/Two extremes/)
    has(container, '3.0000', '9.0000')
    click(/Single value/)
    has(container, '0.0000')
    click(/Uniform/)
    has(container, '4.0000', '2.0000')
    setField(/Interval start a/, '5')
    has(container, 'Choose a at most b')
    noBad(container)
    for (let i = 0; i < 7; i++) setField(new RegExp(`Weight of x = ${i}`), '0')
    has(container, 'Add some probability: all weights are zero')
    noBad(container)
    click(/Reset/)
    has(container, '2.6300', '0.7000')
  })
  it('i1-2 defaults, mirror toggle, bad order, p = 0 and p = 1', () => {
    const { container } = render(<UC09Visual id="i1-2" />)
    has(container, '7.6000', '2.1707', '0.1774', '0.4892', '0.6882')
    fireEvent.click(screen.getByRole('checkbox', { name: /Count failures instead/ }))
    has(container, 'Mirror image: P(failures = k) = P(successes = n − k)', '12.4000')
    fireEvent.click(screen.getByRole('checkbox', { name: /Count failures instead/ }))
    setField(/Range start a/, '9')
    setField(/Range end b/, '3')
    has(container, 'Choose a at most b')
    setField(/Success probability p/, '0')
    has(container, 'all probability sits at k = 0', '0.0000')
    setField(/Success probability p/, '1')
    has(container, 'all probability sits at k = n = 20')
    noBad(container)
    click(/Reset/)
    has(container, '7.6000')
  })
})

describe('UC09 ch02 — interactives', () => {
  it('i2-1 defaults, reliability 0.50, perfect friend, reset', () => {
    const { container } = render(<UC09Visual id="i2-1" />)
    has(container, '0.560', '0.440', '0.857', '0.727', '$806,400', '$612,800', '$193,600')
    setField(/reliability/, '0.5')
    has(container, 'Friend’s advice carries no information: posteriors equal the prior', 'No value')
    setField(/reliability/, '1')
    has(container, '1.000')
    noBad(container)
    click(/Reset/)
    has(container, '$806,400')
  })
  it('i2-2 defaults, k = 3, useless test, reset', () => {
    const { container } = render(<UC09Visual id="i2-2" />)
    has(container, '0.2600', '0.723', '188', '72')
    fireEvent.change(screen.getByRole('combobox'), { target: { value: '2' } })
    has(container, 'assumes the tests are independent given true status', '0.965')
    fireEvent.change(screen.getByRole('combobox'), { target: { value: '1' } })
    setField(/Sensitivity/, '0.5')
    setField(/Correct-negative rate/, '0.5')
    has(container, 'This test carries no useful information')
    noBad(container)
    click(/Reset/)
    has(container, '0.723')
  })
})

describe('UC09 ch03 — interactives', () => {
  it('i3-1 defaults, inverse mode, uniform mode, bad uniform ends', () => {
    const { container } = render(<UC09Visual id="i3-1" />)
    has(container, '−0.0769', '0.5307', '0.0620')
    fireEvent.change(screen.getByRole('combobox', { name: /Event/ }), { target: { value: 'inverse' } })
    has(container, '8353.24', '−0.2533')
    fireEvent.change(screen.getByRole('combobox', { name: /Event/ }), { target: { value: 'between' } })
    setField(/Lower end c/, '12000')
    setField(/Upper end d/, '9000')
    noBad(container)
    click(/Uniform U/)
    setField(/Lower end a/, '700')
    has(container, 'Need a < b')
    setField(/Lower end a/, '400')
    fireEvent.change(screen.getByRole('combobox', { name: /Event/ }), { target: { value: 'gt' } })
    noBad(container)
    click(/Reset/)
    has(container, '0.5307')
  })
  it('i3-2 defaults, draw many, small-sample note, reset', () => {
    const { container } = render(<UC09Visual id="i3-2" />)
    has(container, '450.00 ounces', '−0.6745', '5,615.82', 'no draws yet', '0.0620')
    fireEvent.change(screen.getByRole('combobox', { name: /Number of draws/ }), { target: { value: '100' } })
    click(/Draw many/)
    has(container, 'small samples vary a lot')
    expect(container.textContent).not.toContain('no draws yet')
    fireEvent.change(screen.getByRole('combobox', { name: /Number of draws/ }), { target: { value: '10000' } })
    click(/Draw many/)
    expect(container.textContent).not.toContain('small samples vary a lot')
    noBad(container)
    click(/Reset/)
    has(container, 'no draws yet')
  }, 30000)
})
