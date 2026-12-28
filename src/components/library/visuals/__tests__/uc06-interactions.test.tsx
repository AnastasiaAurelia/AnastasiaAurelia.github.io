import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC06Visual from '../uc06'
import { VISUAL_IDS } from '../uc06-ids'

afterEach(cleanup)
const text = (c: HTMLElement) => c.textContent ?? ''
const noBad = (c: HTMLElement) => expect(text(c)).not.toMatch(/NaN|Infinity|undefined/)
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC06 chapters 1–3: every id renders without NaN', () => {
  for (const id of VISUAL_IDS) {
    it(id, () => {
      const { container } = render(<UC06Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      noBad(container)
    })
  }
})

describe('UC06 ch1 interactives', () => {
  it('i1-1 default identity 1 → 2 / 2 regions, holds; identity 7 differs on 2 regions', () => {
    const { container } = render(<UC06Visual id="i1-1" />)
    expect(text(container)).toContain('Same on all 8 regions: the identity holds for all sets')
    fireEvent.change(screen.getByRole('combobox'), { target: { value: '7' } })
    expect(text(container)).toContain('Differs on 2 region(s): A B^c C, A B C^c')
    expect(text(container)).toContain('One differing region is enough')
    fireEvent.click(screen.getByRole('button', { name: /Reset/ }))
    expect(text(container)).toContain('Same on all 8 regions')
  })
  it('i1-2 defaults: 1176 and 15/2; worded errors; Reset', () => {
    const { container } = render(<UC06Visual id="i1-2" />)
    expect(text(container)).toContain('1176')
    expect(text(container)).toContain('15/2')
    setField(/^Denominator/, '0')
    expect(text(container)).toContain('A fraction needs a nonzero denominator')
    setField(/^Denominator/, '24')
    setField(/^Numerator/, '14')
    expect(text(container)).toContain('reduced to 7/12')
    setField(/^Numerator/, '100000')
    expect(text(container)).toContain('Use whole numbers from 1 to 99999')
    setField(/^Natural number/, '1')
    expect(text(container)).toContain('1 = empty product, corresponds to the fraction 1/1')
    setField(/^Natural number/, '36')
    expect(text(container)).toMatch(/Perfect square\?\s*yes/)
    noBad(container)
    fireEvent.click(screen.getByRole('button', { name: /Reset/ }))
    expect(text(container)).toContain('1176')
  })
})

describe('UC06 ch2 interactives', () => {
  it('i2-1 defaults, toggle, copy B, reset', () => {
    const { container } = render(<UC06Visual id="i2-1" />)
    expect(text(container)).toContain('Diagonal (is x in g(x)?): 1 0 1 0')
    expect(text(container)).toContain('B = {2, 4}')
    expect(text(container)).toContain('Values of g: 4 distinct')
    expect(text(container)).toContain('Subsets missed by g: 12')
    expect(text(container)).toContain('Is B a value of g? No')
    fireEvent.click(screen.getByRole('button', { name: /^Copy$/ }))
    expect(text(container)).toContain('Row 1 now equals the old B')
    expect(text(container)).toContain('Is B a value of g? No')
    fireEvent.click(screen.getByRole('button', { name: /Reset/ }))
    expect(text(container)).toContain('B = {2, 4}')
    // empty B when every diagonal entry is 1
    fireEvent.click(screen.getByRole('button', { name: 'g(2) contains 2: no' }))
    fireEvent.click(screen.getByRole('button', { name: 'g(4) contains 4: no' }))
    expect(text(container)).toContain('B = ∅ (the empty set is a subset too)')
    noBad(container)
  })
  it('i2-2 checkpoints for square and cube', () => {
    const { container } = render(<UC06Visual id="i2-2" />)
    for (const s of ['x = 1.400', '1.960000', '0.00526316', '1.40526316', '1.97476454', '1.9800000']) expect(text(container)).toContain(s)
    setField(/^Candidate x/, '1.5')
    for (const s of ['0.08333333', '1.41666667', '2.00694444']) expect(text(container)).toContain(s)
    fireEvent.click(screen.getByRole('button', { name: /cube/ }))
    setField(/^Candidate x/, '1.25')
    for (const s of ['0.00248344', '1.25248344', '1.96478929', '1.9765625']) expect(text(container)).toContain(s)
    setField(/^Candidate x/, '1.3')
    for (const s of ['0.03885602', '1.26114398', '2.00582952']) expect(text(container)).toContain(s)
    noBad(container)
    fireEvent.click(screen.getByRole('button', { name: /Reset/ }))
    expect(text(container)).toContain('x = 1.400')
  })
})

describe('UC06 ch3 interactives', () => {
  it('i3-1 default readouts, presets, irrational mode, order error', () => {
    const { container } = render(<UC06Visual id="i3-1" />)
    for (const s of ['Case: 2', '0.014357866', 'n = 70', '1.005051', '98.994949', 'm = 99', '99/70', '1.41428571']) expect(text(container)).toContain(s)
    fireEvent.click(screen.getByRole('button', { name: /irrational too: on/ }))
    expect(text(container)).toContain('1.42849')
    expect(text(container)).toContain('Lemma 3.9')
    fireEvent.click(screen.getByRole('button', { name: '−√3 and −1.7' }))
    expect(text(container)).toContain('Case 3 (reflected)')
    expect(text(container)).toContain('55/32')
    fireEvent.click(screen.getByRole('button', { name: '0.333 and 1/3' }))
    expect(text(container)).toContain('n = 3001')
    expect(text(container)).toContain('1000/3001')
    setField(/^x/, '2')
    setField(/^y/, '1')
    expect(text(container)).toContain('Choose x < y')
    noBad(container)
    fireEvent.click(screen.getByRole('button', { name: /Reset/ }))
    expect(text(container)).toContain('99/70')
  })
  it('i3-2 defaults, copy y, student rule + Exercise 3.16', () => {
    const { container } = render(<UC06Visual id="i3-2" />)
    expect(text(container)).toContain('Diagonal: 3, 9, 1, 8, 1, 1')
    expect(text(container)).toContain('y = 0.112122...')
    expect(text(container)).toContain('E_6 = 0.112122 < y ≤ 0.112123')
    expect(text(container)).toContain("y uses only 1s and 2s")
    fireEvent.click(screen.getByRole('button', { name: /^Copy$/ }))
    expect(text(container)).toContain('Row 1 now starts with the old y')
    expect(text(container)).not.toContain('y = 0.112122...')
    fireEvent.click(screen.getByRole('button', { name: /Reset/ }))
    fireEvent.click(screen.getByRole('button', { name: /student rule/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Exercise 3.16' }))
    expect(text(container)).toContain('y = 0.100000...')
    expect(text(container)).toContain('y contains a 0 or 9')
    expect(text(container)).toContain('y = 0.100000... = 1/10, which equals x(1) = 0.0999... as a number.')
    noBad(container)
  })
})
