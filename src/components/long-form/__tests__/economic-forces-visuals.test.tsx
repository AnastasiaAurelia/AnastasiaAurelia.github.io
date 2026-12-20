import { describe, expect, it } from 'vitest'
import { fireEvent, render, within } from '@testing-library/react'
import { EconomicForcesCover, EconomicForcesVisual } from '../economic-forces-visuals'
import { ECONOMIC_FORCES_VISUALS } from '../economic-forces-visual-ids'

const fig = (n: number) => document.querySelector(`figure[data-figure-number="${n}"]`) as HTMLElement
const has = (el: HTMLElement, text: string) => expect(within(el).getAllByText(text).length).toBeGreaterThan(0)

describe('economic-forces visuals (Article 03)', () => {
  it('renders every figure id with a numbered caption', () => {
    for (const id of ECONOMIC_FORCES_VISUALS) {
      const { container, unmount } = render(<EconomicForcesVisual id={id} />)
      expect(container.querySelector('figcaption')?.textContent).toMatch(/(Figure|Interactive) \d/)
      unmount()
    }
  })

  it('renders the cover illustration with no NaN/undefined leaking into text', () => {
    const { container } = render(<EconomicForcesCover />)
    expect(container.textContent).not.toMatch(/NaN|undefined/)
    expect(container.querySelector('svg')).toBeTruthy()
  })

  it('arbitrage game: alertness=0 keeps the gap flat; dragging it up shrinks the final gap', () => {
    render(<EconomicForcesVisual id="arbitrage-discovery-game" />)
    const f = fig(2)
    const alertness = within(f).getByLabelText('Entrepreneurial alertness (α) (%)')
    fireEvent.blur(alertness, { target: { value: '0' } })
    has(f, '$10.00')
    fireEvent.blur(alertness, { target: { value: '80' } })
    expect(within(f).getByText(/Gap remaining after 16 rounds/).parentElement?.textContent).not.toContain('$10.00')
  })

  it('confidence simulator: contraction during a panic produces the documented "worse" label', () => {
    render(<EconomicForcesVisual id="confidence-velocity-simulator" />)
    const f = fig(3)
    has(f, "Worse than holding steady — Thornton’s exact warning.")
  })

  it('commons game: the 0.5 threshold is visible and the default (Game 4) stays at mutual defection', () => {
    render(<EconomicForcesVisual id="commons-governance-simulator" />)
    const f = fig(4)
    has(f, '50%')
    has(f, 'Mutual defection')
    const catchRate = within(f).getByLabelText('Catch rate (y) — chance a true defector is caught (%)')
    fireEvent.blur(catchRate, { target: { value: '100' } })
    const errorRate = within(f).getByLabelText('Error rate (x) — chance a cooperator is mistakenly punished (%)')
    fireEvent.blur(errorRate, { target: { value: '0' } })
    has(f, 'Mutual cooperation')
  })

  it('commons game: an exact tie at the threshold shows "Indifferent", not a confident verdict', () => {
    // Corrected after independent review: catch=90%, error=40% is margin=0.5 exactly (the
    // threshold itself) -- neither "Mutual cooperation" nor "Mutual defection" is accurate there.
    render(<EconomicForcesVisual id="commons-governance-simulator" />)
    const f = fig(4)
    const catchRate = within(f).getByLabelText('Catch rate (y) — chance a true defector is caught (%)')
    fireEvent.blur(catchRate, { target: { value: '90' } })
    const errorRate = within(f).getByLabelText('Error rate (x) — chance a cooperator is mistakenly punished (%)')
    fireEvent.blur(errorRate, { target: { value: '40' } })
    has(f, 'Indifferent — no unique equilibrium here')
  })

  it('Edgeworth box: MRS_A = MRS_B check renders equal numbers at the default point', () => {
    render(<EconomicForcesVisual id="edgeworth-efficiency-distribution-explorer" />)
    const f = fig(5)
    const label = within(f).getByText('MRS_A = MRS_B (efficiency check)')
    const text = label.nextElementSibling?.textContent ?? ''
    const [left, right] = text.split('=').map((s) => Number(s.trim()))
    expect(left).toBeCloseTo(right, 2)
  })

  it('trade simulator: Ricardo baseline shown; equal wages give a 1.00x distortion', () => {
    render(<EconomicForcesVisual id="trade-wage-simulator" />)
    const f = fig(6)
    has(f, '390h')
    has(f, '360h')
    has(f, '1.00×')
  })
})
