import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC19Visual from '../uc19'
import { VISUAL_IDS } from '../uc19-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const has = (c: HTMLElement, ...t: string[]) => t.forEach((s) => expect(c.textContent).toContain(s))

const NEW_IDS = VISUAL_IDS.filter((id) => /^[fi][789]-/.test(id))

describe('UC19 chapters 7–9 — every id renders', () => {
  it('lists 15 ids', () => expect(NEW_IDS.length).toBe(15))
  it.each(NEW_IDS)('%s', (id) => {
    const { container } = render(<UC19Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    expect(container.querySelector('svg[role="img"]')).not.toBeNull()
    noBad(container)
  })
})

describe('UC19 ch7 / ch8 interactives', () => {
  it('i7-1 defaults, homoskedastic state, reset', () => {
    const { container } = render(<UC19Visual id="i7-1" />)
    has(container, '0.5055', '0.4622', '0.2900', '1.094', '3.04', 'Usual standard error is too small.')
    setField(/Exponent γ/, '0')
    has(container, 'Homoskedastic: all three agree.', '0.0388')
    noBad(container)
    click(/Reset/)
    has(container, '0.5055')
  })
  it('i8-1 defaults, alternating design, invalid input keeps last value', () => {
    const { container } = render(<UC19Visual id="i8-1" />)
    has(container, '0.0603', '0.0254', '2.37', '59.1%', 'tests over-reject')
    click(/Alternating/)
    has(container, '0.1122', '0.2399', '0.47', '>99.9%', 'tests are conservative')
    setField(/Error autocorrelation/, '5')
    has(container, 'Enter n from 10 to 200 and rho from -0.9 to 0.9.')
    has(container, '0.1122')
    noBad(container)
  })
  it('i8-2 steps, runs to convergence for both methods and resets', () => {
    const { container } = render(<UC19Visual id="i8-2" />)
    has(container, 'Round number: 0')
    click(/^Step$/)
    has(container, '0.5534', '0.5922', '3.3841', '1.0822')
    click(/Run to convergence/)
    has(container, 'Converged: rho changed by less than 0.00001.', '0.5521', '0.5967')
    noBad(container)
    click(/Reset/)
    has(container, 'Round number: 0')
  })
})

describe('UC19 ch9 interactives', () => {
  it('i9-1 exact readouts, presets, no first stage', () => {
    const { container } = render(<UC19Visual id="i9-1" />)
    has(container, '0.0900', '0.0800', '0.1333', '0.0230', 'IV is less biased than OLS.')
    click(/Worked example 9.6 violation/)
    has(container, '0.0902', '0.0925', 'IV is MORE biased than OLS.', '(approximate)')
    click(/Weak first stage/)
    has(container, '0.0336')
    expect(container.textContent).not.toContain('Weak instrument')
    setField(/π \(first stage/, '0.05')
    has(container, 'Weak instrument: IV estimates are extremely dispersed')
    noBad(container)
    setField(/π \(first stage/, '0')
    has(container, 'No first stage: Cov(z, S) = 0')
    noBad(container)
    click(/Reset/)
    has(container, 'IV is less biased than OLS.')
  })
  it('i9-1 draws new samples with the next seed', () => {
    const { container } = render(<UC19Visual id="i9-1" />)
    has(container, 'seed 914')
    click(/Draw 500 new samples/)
    has(container, 'seed 915')
    noBad(container)
  })
  it('i9-2 presets, direct effect and no-first-stage edge', () => {
    const { container } = render(<UC19Visual id="i9-2" />)
    has(container, '-2437.5'.replace('-', '−'), '6.25', '−15.1%')
    click(/Quarter of birth/)
    has(container, '0.0800', '9.09')
    click(/Same-sex siblings/)
    has(container, '−0.1167', '16.67')
    setField(/Mean treatment, z = 1/, '0.37')
    has(container, 'No first stage: the instrument does not change the treatment')
    noBad(container)
    click(/Twins/)
    has(container, '−0.0790', '1.61')
    setField(/Mean outcome, z = 1/, 'abc')
    has(container, 'Enter a number')
    noBad(container)
  })
})
