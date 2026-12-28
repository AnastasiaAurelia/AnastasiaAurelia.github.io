import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC02Visual from '../uc02'
import { VISUAL_IDS } from '../uc02-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

const IDS = ['f10-1', 'f10-2', 'i10-1', 'f10-3', 'f10-4', 'i10-2', 'f10-5', 'f11-1', 'i11-1', 'f11-2', 'i11-2', 'f11-3', 'f11-4', 'f12-1', 'i12-1', 'f12-2', 'i12-2', 'f12-3']

describe('UC02 ch10–12 — every id is registered and renders real numbers', () => {
  it('ids are in VISUAL_IDS', () => {
    for (const id of IDS) expect(VISUAL_IDS as readonly string[]).toContain(id)
  })
  for (const id of IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC02Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      noBad(container)
    })
  }
})

describe('UC02 ch10 — interactives', () => {
  it('i10-1 defaults, no-information bound, band covering everything, draw a poll', () => {
    const { container } = render(<UC02Visual id="i10-1" />)
    for (const t of ['0.0569', '0.2500', '0.0455', '0.0574', '500', '97']) expect(container.textContent).toContain(t)
    setField(/n \(sample size/, '10')
    setField(/ε \(accuracy/, '0.05')
    expect(container.textContent).toContain('1 (no information)')
    noBad(container)
    setField(/n \(sample size/, '100')
    setField(/ε \(accuracy/, '0.2')
    click(/Draw a poll/)
    expect(container.textContent).toContain('Drawn poll')
    setField(/n \(sample size/, '110')
    expect(container.textContent).not.toContain('Drawn poll')
    click(/Reset/)
    expect(container.textContent).toContain('0.0569')
    noBad(container)
  })
  it('i10-1 extreme corners of the slider ranges stay finite', () => {
    const { container } = render(<UC02Visual id="i10-1" />)
    setField(/f \(true fraction/, '0.05')
    setField(/n \(sample size/, '2000')
    setField(/ε \(accuracy/, '0.01')
    noBad(container)
    setField(/f \(true fraction/, '0.95')
    setField(/n \(sample size/, '10')
    setField(/ε \(accuracy/, '0.2')
    noBad(container)
  })
  it('i10-2 defaults and summand choice', () => {
    const { container } = render(<UC02Visual id="i10-2" />)
    for (const t of ['4.5000', '5.2500', '18.000', '4.583', '0.0447', '1.289']) expect(container.textContent).toContain(t)
    click(/^Bernoulli\(0\.1\)$/)
    expect(container.textContent).toContain('0.4036')
    click(/^three-point/)
    expect(container.textContent).toContain('0.1173')
    setField(/^n \(number of terms/, '64')
    expect(container.textContent).toContain('0.0304')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('0.0447')
  })
})

describe('UC02 ch11 — interactives', () => {
  it('i11-1 defaults and lopsided prior', () => {
    const { container } = render(<UC02Visual id="i11-1" />)
    for (const t of ['0.5381', '0.2118', '0.0620', '0.0677', '0.3000']) expect(container.textContent).toContain(t)
    setField(/^p \(prior/, '0.01')
    expect(container.textContent).toContain('MAP always decides −1: the prior outweighs any observation')
    expect(container.textContent).toContain('0.0100')
    setField(/^p \(prior/, '0.99')
    expect(container.textContent).toContain('MAP always decides +1')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('0.2118')
  })
  it('i11-1 p = 0.5 gives a tie at z = 0', () => {
    const { container } = render(<UC02Visual id="i11-1" />)
    setField(/^p \(prior/, '0.5')
    setField(/^z \(observed/, '0')
    expect(container.textContent).toContain('tie')
    noBad(container)
  })
  it('i11-2 defaults and the 2a ≤ L guard', () => {
    const { container } = render(<UC02Visual id="i11-2" />)
    for (const t of ['[0.000, 1.500]', '0.7500', '0.1875', '0.7059', '0.1894', '0.2917', '0.3137', '5.3333']) expect(container.textContent).toContain(t)
    setField(/^L \(prior/, '2')
    setField(/^a \(noise/, '1.5')
    expect(container.textContent).toContain('noise wider than half the prior range')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).not.toContain('noise wider than half')
    expect(container.textContent).toContain('0.2917')
  })
  it('i11-2 x moves to the edge when L shrinks; pinned reading', () => {
    const { container } = render(<UC02Visual id="i11-2" />)
    setField(/^x \(observation/, '9')
    expect(container.textContent).toContain('this reading pins Θ down exactly')
    setField(/^L \(prior/, '4')
    expect(container.textContent).toContain('x moved to the edge of the possible readings')
    noBad(container)
  })
})

describe('UC02 ch12 — interactives', () => {
  it('i12-1 exact coverage values and tally', () => {
    const { container } = render(<UC02Visual id="i12-1" />)
    expect(container.textContent).toContain('0.9298')
    click(/^plug-in$/)
    expect(container.textContent).toContain('0.9529')
    setField(/^Sample size n/, '100')
    expect(container.textContent).toContain('0.9502')
    click(/^known sigma$/)
    expect(container.textContent).toContain('0.9372')
    expect(container.textContent).toMatch(/Intervals covering p: \d+ of 50/)
    click(/Draw new intervals/)
    expect(container.textContent).toMatch(/Running total: \d+ \/ 100/)
    click(/Reset/)
    expect(container.textContent).toMatch(/Running total: \d+ \/ 50/)
    noBad(container)
  })
  it('i12-1 plug-in with tiny p shows the zero-width note when it occurs', () => {
    const { container } = render(<UC02Visual id="i12-1" />)
    click(/^plug-in$/)
    setField(/^True probability p/, '0.05')
    setField(/^Sample size n/, '5')
    setField(/^Number of intervals drawn/, '200')
    expect(container.textContent).toContain('zero-width interval (all outcomes equal)')
    noBad(container)
  })
  it('i12-2 defaults, n sweep, worded extremes', () => {
    const { container } = render(<UC02Visual id="i12-2" />)
    for (const t of ['0.548', '4.935', '0.0500', '0.0877']) expect(container.textContent).toContain(t)
    setField(/^Sample size n/, '1')
    expect(container.textContent).toContain('0.7405')
    setField(/^Sample size n/, '50')
    setField(/^Alternative mean/, '3')
    expect(container.textContent).toContain('less than 0.0001')
    noBad(container)
    click(/^off$/)
    setField(/^Threshold t/, '-1')
    expect(container.textContent).toContain('greater than 0.9999')
    setField(/^Threshold t/, '5')
    expect(container.textContent).toContain('threshold limited to the plotted range')
    click(/Reset/)
    expect(container.textContent).toContain('0.0877')
    noBad(container)
  })
})
