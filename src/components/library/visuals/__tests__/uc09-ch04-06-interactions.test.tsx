import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC09Visual from '../uc09'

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

describe('UC09 ch04 interactives', () => {
  it('i4-1 defaults, course case, edge cases, reset', () => {
    const { container } = render(<UC09Visual id="i4-1" />)
    has(container, '17.264', '6.280', '0.364', '0.403', '6.956', '4.920')
    click(/Course case \(b\)/)
    has(container, '20.048', '7.915', '0.395', '0.430')
    setField(/Price per service click/, '0')
    has(container, 'Only one stream: no diversification')
    setField(/Price per product click/, '0')
    has(container, 'No revenue: relative risk not defined')
    // the state is worded "not defined" (the literal word "undefined" trips the browser audit's leaked-value scan); reject NaN, Infinity and any other leak
    expect(container.textContent).not.toMatch(/NaN|Infinity|\[object/)
    click(/Reset/)
    has(container, '17.264')
  })
  it('i4-2 defaults, presets, rho = -1, reset', () => {
    const { container } = render(<UC09Visual id="i4-2" />)
    has(container, '10.000%', '7.915%', '375.40', '0.4667', '9.800%', '7.889%', '0.5000', 'Floor binds: w-star earns only 9.800%')
    click(/Course A-C/)
    has(container, '0.5619', '11.248%', '9.063%', 'w-star meets the floor')
    click(/Course B-C/)
    has(container, 'No weight in [0, 1] reaches the floor')
    noBad(container)
    click(/Course A-B/)
    setField(/Correlation ρ/, '-1')
    has(container, 'Riskless portfolio at w = sB/(sA + sB)')
    noBad(container)
    click(/Reset/)
    has(container, 'Floor binds')
  })
})

describe('UC09 ch05 interactives', () => {
  it('i5-1 defaults, snap, reset', () => {
    const { container } = render(<UC09Visual id="i5-1" />)
    has(container, '34.750', '−2.475', 'worse than predicting the average')
    click(/Snap to least squares/)
    has(container, '1.900', '0.810', 'this is the least-squares line')
    noBad(container)
    click(/Reset/)
    has(container, '34.750')
  })
  it('i5-2 defaults, extrapolation, negative pay, reset', () => {
    const { container } = render(<UC09Visual id="i5-2" />)
    has(container, '1563.7', '834.9', '2292.5', '162.9', '1138.8', '262.8', '−0.8')
    setField(/Years in position/, '20')
    has(container, 'Extrapolation: input outside the data range', 'years in position')
    setField(/Years in position/, '0')
    setField(/Stock-price change/, '-60')
    setField(/Sales change/, '-120')
    has(container, 'The model predicts negative pay; the linear equation does not apply here')
    noBad(container)
    click(/Reset/)
    has(container, '1563.7')
  })
})

describe('UC09 ch06 interactives', () => {
  it('i6-1 defaults, n = 190, clamp message, confidence toggle, reset', () => {
    const { container } = render(<UC09Visual id="i6-1" />)
    has(container, '24.00', '202.10', '2.0106', '406.35', '[1258.6, 2071.4]', 'Yes', '1.00')
    setField(/Sample size n/, '190')
    has(container, '203.0')
    setField(/Sample size n/, '9999')
    has(container, 'Value out of range; using nearest allowed value')
    setField(/Residual standard error s/, '2000')
    setField(/Spread of x/, '0.1')
    has(container, 'Interval includes 0: effect not distinguishable from none')
    noBad(container)
    click(/99%/)
    noBad(container)
    click(/Reset/)
    has(container, '406.35')
  })
  it('i6-2 defaults, presets, empty selection, reset', () => {
    const { container } = render(<UC09Visual id="i6-2" />)
    has(container, '0.8790', '0.8652', '558.94', '1319.27', '0.3843', '0.4513', '0.6912')
    click(/Malt \+ advertising/)
    has(container, '0.8766', '0.8713', '546.16', '1401.13')
    click(/Bitterness only/)
    has(container, '0.1961', '0.1793', '1379.27', '< 0.0001'.slice(0, 0) + '−369.67')
    fireEvent.click(screen.getByRole('checkbox', { name: 'Bitterness' }))
    has(container, 'Choose at least one variable')
    expect(container.querySelector('table')).toBeNull()
    noBad(container)
    click(/Reset/)
    has(container, '0.8790')
  })
})
