import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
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

describe('UC03 ch13–15 — every id renders real numbers', () => {
  for (const id of VISUAL_IDS.filter((v) => /^[fi]1[345]-/.test(v))) {
    it(`${id} renders`, async () => {
      const { container } = render(<UC03Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelector('svg[role="img"]')).not.toBeNull()
      if (id === 'i14-2') await waitFor(() => expect(container.textContent).toContain('4.667'))
      noBad(container)
    })
  }
  it('has the 17 ids of chapters 13–15', () => {
    expect(VISUAL_IDS.filter((v) => /^[fi]1[345]-/.test(v)).length).toBe(17)
  })
})

describe('UC03 ch15 — interactives', () => {
  it('i15-1 defaults, family switch resets the link, undefined mean is worded', () => {
    const { container } = render(<UC03Visual id="i15-1" />)
    has(container, '−1.000', '0.2689', '0.1966', '0.3679', '1.4918')
    click(/^Gamma$/)
    expect((screen.getByRole('combobox') as HTMLSelectElement).value).toBe('reciprocal')
    has(container, 'Mean not defined: the linear predictor must be positive for this link.')
    noBad(container)
    click(/^Poisson$/)
    expect((screen.getByRole('combobox') as HTMLSelectElement).value).toBe('log')
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'identity' } })
    noBad(container)
    setField(/Point x₀/, '20')
    noBad(container)
    click(/Reset/)
    has(container, '0.2689')
  })
  it('i15-1 huge means are reported, not drawn', () => {
    const { container } = render(<UC03Visual id="i15-1" />)
    click(/^Poisson$/)
    setField(/Intercept/, '6')
    setField(/Slope/, '1')
    setField(/Point x₀/, '20')
    has(container, 'Mean too large to display.')
    noBad(container)
  })
  it('i15-2 defaults, logistic noise, extreme eta, reset', () => {
    const { container } = render(<UC03Visual id="i15-2" />)
    has(container, '0.7881', '1.0000')
    click(/^Logistic$/)
    has(container, '0.6900', '1.8138')
    click(/Reset/)
    has(container, '0.7881')
    setField(/Linear predictor/, '6')
    has(container, 'rounded; not exactly 1')
    noBad(container)
    fireEvent.click(screen.getByRole('checkbox', { name: /Show both/ }))
    noBad(container)
  })
})

describe('UC03 ch13 and ch14 — spot checks of the defaults', () => {
  it('i13-1 default posterior Beta(9, 5)', () => {
    const { container } = render(<UC03Visual id="i13-1" />)
    has(container, 'Beta(9.0, 5.0)', '0.6429', '0.6667', '0.7000', '0.2857', '0.1237', '0.3857', '0.8614', '0.4013', '0.8737')
  })
  it('i13-2 default ridge posterior', () => {
    const { container } = render(<UC03Visual id="i13-2" />)
    has(container, '1.5065', '0.1796', '1.5567', '0.9677')
  })
  it('i14-1 default θ = 0 readouts', () => {
    const { container } = render(<UC03Visual id="i14-1" />)
    has(container, '22.000', '68.8%', '10.000')
  })
})
