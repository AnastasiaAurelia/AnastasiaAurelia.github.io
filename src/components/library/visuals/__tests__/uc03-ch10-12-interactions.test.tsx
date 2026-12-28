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

describe('UC03 ch10–12 — every id renders real numbers', () => {
  for (const id of VISUAL_IDS.filter((v) => /^[fi]1[012]-/.test(v))) {
    it(`${id} renders`, async () => {
      const { container } = render(<UC03Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelector('svg[role="img"]')).not.toBeNull()
      if (id === 'i10-2') await waitFor(() => expect(container.textContent).toContain('0.409'))
      noBad(container)
    })
  }
  it('has the 19 ids of chapters 10–12', () => {
    expect(VISUAL_IDS.filter((v) => /^[fi]1[012]-/.test(v)).length).toBe(19)
  })
})

describe('UC03 ch10 — interactives', () => {
  it('i10-1 default data: gap 0.295, √n gap 0.834, t = 0.58; edge cases; reset', () => {
    const { container } = render(<UC03Visual id="i10-1" />)
    has(container, '0.295', '0.834', '0.58', '1.358')
    setField(/Sample size n/, '5000')
    has(container, 'n must be between 5 and 2000')
    noBad(container)
    click(/^N\(0, 1\)$/)
    noBad(container)
    click(/New sample/)
    noBad(container)
    fireEvent.click(screen.getByRole('checkbox', { name: /Show bottom panel/ }))
    expect(container.querySelectorAll('svg[role="img"]').length).toBe(1)
    click(/Reset/)
    has(container, '0.295', '0.834')
  })
  it('i10-2 simulates, reports numbers and never shows a bare zero fraction', async () => {
    const { container } = render(<UC03Visual id="i10-2" />)
    await waitFor(() => expect(container.textContent).toContain('Lilliefors 5% quantile'))
    await waitFor(() => expect(screen.queryByText(/simulating…/)).toBeNull(), { timeout: 5000 })
    has(container, '0.409')
    expect(container.textContent).toMatch(/P\(plug-in statistic > c\)\s*(< 0\.0001|0\.\d{4})/)
    noBad(container)
    click(/^√n D$/)
    noBad(container)
    setField(/Sample size n/, '20')
    // on the √n D scale the exact KS quantile is √20 × 0.294 = 1.315
    await waitFor(() => expect(container.textContent).toContain('1.315'), { timeout: 5000 })
    click(/^D$/)
    await waitFor(() => expect(container.textContent).toContain('0.294'), { timeout: 5000 })
    click(/Reset/)
    await waitFor(() => expect(container.textContent).toContain('0.409'), { timeout: 5000 })
  }, 30000)
})

describe('UC03 ch11 — interactives', () => {
  it('i11-1 defaults, identity, singular data, reset', () => {
    const { container } = render(<UC03Visual id="i11-1" />)
    has(container, '1.300', '0.900', '1.900', '2.000', '0.100')
    click(/Set candidate to least squares/)
    has(container, 'Candidate = least squares (penalty 0)')
    noBad(container)
    setField(/Candidate slope/, '2')
    has(container, 'RSS_LS + penalty =')
    noBad(container)
    click(/Reset/)
    has(container, '2.000', '0.100')
  })
  it('i11-1 drag data points to one x → worded non-identifiable state', () => {
    const { container } = render(<UC03Visual id="i11-1" />)
    for (let i = 1; i <= 5; i++) {
      const h = screen.getByRole('slider', { name: new RegExp(`^Data point ${i}:`) })
      // shift + ArrowLeft moves 1.0 per press and clamps at x = 0: every dose ends up equal
      for (let k = 0; k < 10; k++) fireEvent.keyDown(h, { key: 'ArrowLeft', shiftKey: true })
    }
    has(container, 'Slope not identifiable: all doses are equal (S_xx = 0)')
    noBad(container)
    click(/Reset/)
    has(container, '1.300', '0.900')
  })
  it('i11-2 defaults, check values at r = 0.9, rejects |r| = 1', () => {
    const { container } = render(<UC03Visual id="i11-2" />)
    has(container, '1.000', '0.0500', '0.2236', '0.4383')
    setField(/Correlation r/, '0.9')
    has(container, '5.263', '0.2632', '0.5130', '1.0054', '−0.90')
    setField(/Correlation r/, '1')
    has(container, 'rank-deficient design: coefficients not identifiable')
    noBad(container)
    setField(/Correlation r/, '0.99')
    has(container, 'variance inflated 50.3 times')
    click(/Resample/)
    click(/Reset/)
    has(container, '0.2236')
  })
})

describe('UC03 ch12 — interactives', () => {
  it('i12-1 defaults and check values, worded edge states', () => {
    const { container } = render(<UC03Visual id="i12-1" />)
    has(container, '(1.6667, 0.6667)', '(1.3333, 0.3333)', '{1, 2}', '1.6667', '4.000', '(0.5000, 0.5000)')
    setField(/Penalty λ/, '2')
    has(container, '(1.0000, 0.0000)', '{1}')
    setField(/Penalty λ/, '4')
    has(container, 'λ ≥ λmax: all coefficients are exactly 0', 'none')
    setField(/Penalty λ/, '0')
    has(container, 'λ = 0: Lasso = least squares')
    setField(/Correlation ρ/, '1')
    has(container, 'Collinear covariates: least squares is not unique (rank 1)')
    setField(/c₁/, '0')
    setField(/c₂/, '0')
    has(container, 'No signal: LS and Lasso are both 0')
    noBad(container)
    fireEvent.click(screen.getByRole('checkbox', { name: /Show ridge ball/ }))
    noBad(container)
    click(/Reset/)
    has(container, '(1.3333, 0.3333)')
  })
  it('i12-2 defaults, check values, k > n handling, reset', () => {
    const { container } = render(<UC03Visual id="i12-2" />)
    has(container, '−0.000667', '0.001111', '0.0011116', '0.004100', '3.684', '0.0003852', 'interior')
    expect(container.textContent).toContain('16')
    setField(/Point x₀/, '0')
    has(container, '0.019400', '0.0023764', 'boundary')
    click(/f₂/)
    setField(/Point x₀/, '0.5')
    has(container, '0.011436', '0.0012419', '0.008185', '2.414', '0.0011931')
    setField(/Point x₀/, '0.25')
    has(container, 'Bias cancels at this point by symmetry')
    noBad(container)
    setField(/Neighbours k/, '100')
    has(container, 'Window covers all data')
    setField(/Grid size n/, '20')
    has(container, 'k was set to n = 20')
    noBad(container)
    click(/Resample noise/)
    click(/Reset/)
    has(container, '0.0011116')
  })
})
