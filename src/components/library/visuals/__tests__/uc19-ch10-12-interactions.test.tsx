import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC19Visual from '../uc19'
import { VISUAL_IDS } from '../uc19-ids'

afterEach(cleanup)
// "undefined" is a legitimate word here (spec-mandated states such as "undefined (division by zero)"), so only
// NaN, Infinity and a negative zero are treated as leaks.
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|−0\.0+(?!\d)/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const has = (c: HTMLElement, ...t: string[]) => t.forEach((s) => expect(c.textContent).toContain(s))

const NEW_IDS = VISUAL_IDS.filter((id) => /^[fi](10|11|12)-/.test(id))

describe('UC19 chapters 10–12 — every id renders', () => {
  it('lists 18 ids', () => expect(NEW_IDS.length).toBe(18))
  it.each(NEW_IDS)('%s', (id) => {
    const { container } = render(<UC19Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    expect(container.querySelector('svg[role="img"]')).not.toBeNull()
    noBad(container)
  })
})

describe('UC19 ch10 interactives', () => {
  it('i10-1 defaults, infeasible covariance, no error, reset', () => {
    const { container } = render(<UC19Visual id="i10-1" />)
    has(container, '0.8000', '0.0800', '0.1000', '0.763')
    click(/Shared bias/)
    has(container, '0.0889')
    setField(/c \(error covariance\)/, '2.5')
    has(container, 'Infeasible: error covariance cannot exceed')
    noBad(container)
    setField(/c \(error covariance\)/, '0')
    setField(/σ1² \(noise variance, report 1\)/, '0')
    has(container, 'No error: OLS = IV')
    noBad(container)
    click(/Reset/)
    has(container, '0.0800')
  })
  it('i10-1 not identified when the second report is uncorrelated with the first', () => {
    const { container } = render(<UC19Visual id="i10-1" />)
    setField(/σT² \(variance of true x\)/, '0.5')
    setField(/c \(error covariance\)/, '-0.5')
    has(container, 'IV not identified')
    noBad(container)
  })
  it('i10-2 defaults, other values, rejected bandwidth, reset', () => {
    const { container } = render(<UC19Visual id="i10-2" />)
    has(container, '5.0700', '0.0700', '19.7800', '24.8500')
    setField(/h \(bandwidth, points\)/, '5')
    has(container, '5.0367')
    setField(/k \(curvature\)/, '0')
    has(container, '5.0000')
    setField(/h \(bandwidth, points\)/, '1')
    has(container, 'Need at least two points on each side')
    has(container, '5.0000')
    click(/Reset/)
    has(container, '5.0700')
    noBad(container)
  })
})

describe('UC19 ch11 interactives', () => {
  it('i11-1 defaults, presets, weak shifter', () => {
    const { container } = render(<UC19Visual id="i11-1" />)
    has(container, '10.0000', '0.3000', '0.5000', '1.8000', '−2.0000', '−1.5926', 'Demand identified (storm moves price)')
    click(/Worked example 11\.3/)
    has(container, '−2.0000', 'Demand NOT identified: β2 = 0', 'Supply NOT identified: α2 = 0', 'not identified')
    noBad(container)
    click(/Weak storm/)
    has(container, 'weak shifter: ILS demand estimate unreliable in small samples')
    click(/Only supply shocks/)
    noBad(container)
    click(/Reset/)
    has(container, '−1.5926')
  })
  it('i11-1 no variation in price', () => {
    const { container } = render(<UC19Visual id="i11-1" />)
    click(/Worked example 11\.3/)
    setField(/σe \(demand shock SD\)/, '0')
    setField(/σn \(supply shock SD\)/, '0')
    has(container, 'No variation in price: OLS slope not defined')
    noBad(container)
  })
  it('i11-2 defaults, worked example, non-monotone state, no first stage', () => {
    const { container } = render(<UC19Visual id="i11-2" />)
    has(container, '−17.2609', '−26.6667', '−15.0000', '−9.6000', 'Monotone: IV is a weighted average of slopes')
    click(/Worked example 11\.9/)
    has(container, '−10.0')
    setField(/f \(share of days where the storm lowers price\)/, '0.6')
    has(container, 'Monotonicity fails: some weights are negative')
    noBad(container)
    click(/Reset/)
    has(container, '−17.2609')
    setField(/c \(centre of calm-day prices\)/, '1')
    setField(/h \(half-width of calm-day prices\)/, '1')
    has(container, 'calm-price range shortened so that all prices stay above 0.05')
    noBad(container)
  })
})

describe('UC19 ch12 interactive', () => {
  it('i12-1 defaults, presets, edge cases', () => {
    const { container } = render(<UC19Visual id="i12-1" />)
    has(container, '0.1955', '0.1000', '0.0500', '0.2000', '0.0292', '0.0386', '46.875', 'Strong first stage')
    click(/Weak instrument/)
    has(container, 'Weak first stage: expect bias towards OLS and poor coverage')
    noBad(container)
    click(/Reset/)
    setField(/πz \(instrument strength\)/, '0')
    has(container, 'Instrument has no effect: 2SLS not identified', 'no true first stage')
    noBad(container)
    click(/Reset/)
    setField(/πx \(covariate effect on S\)/, '-1')
    has(container, 'Simple first stage has zero slope: shortcut and naive IV undefined')
    noBad(container)
    click(/Uncorrelated covariate/)
    click(/No endogeneity/)
    noBad(container)
  })
  it('i12-1 coverage needs 100 valid replications; run advances the seed', () => {
    const { container } = render(<UC19Visual id="i12-1" />)
    has(container, 'Coverage, correct SE')
    expect(container.textContent).toMatch(/Coverage, correct SE\d+\.\d%/)
    click(/^Run$/)
    expect((screen.getByRole('textbox', { name: /Seed/ }) as HTMLInputElement).value).toBe('1202')
  })
})
