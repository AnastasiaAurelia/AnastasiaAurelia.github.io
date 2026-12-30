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

describe('UC19 chapters 1–3 — every id renders', () => {
  it.each(VISUAL_IDS)('%s', (id) => {
    const { container } = render(<UC19Visual id={id} />)
    expect(container.querySelector('figure')).not.toBeNull()
    expect(container.querySelector('svg[role="img"]')).not.toBeNull()
    noBad(container)
  })
})

describe('UC19 ch1 interactives', () => {
  it('i1-1 defaults, base-rate effect, reset', () => {
    const { container } = render(<UC19Visual id="i1-1" />)
    has(container, '69.2 %', '0.2600', '180', '80', '720')
    setField(/Prior P/, '0.01')
    has(container, '8.3 %', '0.1080')
    noBad(container)
    click(/Reset/)
    has(container, '69.2 %')
  })
  it('i1-1 rejects out-of-range input with a worded message', () => {
    const { container } = render(<UC19Visual id="i1-1" />)
    setField(/Prior P/, '1.5')
    has(container, 'must be between')
    has(container, '69.2 %')
    noBad(container)
  })
  it('i1-2 defaults and p = 1', () => {
    const { container } = render(<UC19Visual id="i1-2" />)
    has(container, '5.00', '20.00', '4.47', '0.3277')
    setField(/Success chance p/, '1')
    has(container, 'Success is certain in the first period.', '0.00')
    noBad(container)
    setField(/Success chance p/, '0.01')
    has(container, '100.00', '66.9 %')
    noBad(container)
    click(/Reset/)
    has(container, '0.3277')
  })
})

describe('UC19 ch2 interactives', () => {
  it('i2-1 default theoretical readouts', () => {
    const { container } = render(<UC19Visual id="i2-1" />)
    has(container, '1.0000', '0.16667', '0.40825')
    noBad(container)
  })
  it('i2-1 sample variance with n = 1 and Bernoulli', () => {
    const { container } = render(<UC19Visual id="i2-1" />)
    fireEvent.click(screen.getByRole('button', { name: 'Sample variance' }))
    setField(/Sample size n/, '1')
    has(container, 'Sample variance needs n of at least 2')
    noBad(container)
    setField(/Sample size n/, '10')
    has(container, 'not shown for this population')
    fireEvent.change(screen.getByLabelText('Population'), { target: { value: 'bernoulli' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sample mean' }))
    setField(/Sample size n/, '3')
    has(container, 'k/n')
    noBad(container)
    click(/Draw again/)
    noBad(container)
    click(/Reset/)
    has(container, '0.16667')
  })
  it('i2-2 defaults, jump to optimum, b = 0, share validation', () => {
    const { container } = render(<UC19Visual id="i2-2" />)
    has(container, '857.1', '428.6 and 428.6', '0.00112', '0.0335', '0.3874', '2.4 %')
    setField(/p: treated share/, '0.97')
    has(container, 'Share must be between 0.05 and 0.95')
    has(container, '0.00112')
    click(/Jump to optimal/)
    has(container, '0.00107')
    setField(/b: extra cost/, '0')
    has(container, 'Treatment costs nothing extra, so balance is best.', '0.5000', '0.0 %')
    noBad(container)
    click(/Reset/)
    has(container, '857.1')
  })
})

describe('UC19 ch3 interactives', () => {
  it('i3-1 defaults and snap', () => {
    const { container } = render(<UC19Visual id="i3-1" />)
    has(container, '0.2000', '1.1500', '3.100', '0.9446', '4.000', 'OLS is lower by 0.900', '0.000')
    click(/Snap manual line/)
    has(container, 'Equal to OLS.')
    noBad(container)
    click(/Reset/)
    has(container, 'OLS is lower by 0.900')
  })
  it('i3-1 add and remove points, minimum of two', () => {
    const { container } = render(<UC19Visual id="i3-1" />)
    click(/Add point/)
    expect(container.querySelectorAll('[role="slider"]').length).toBe(7)
    click(/Remove mode/)
    for (let i = 0; i < 5; i++) fireEvent.click(container.querySelectorAll('[role="button"][aria-label^="Remove point"]')[0])
    has(container, 'Two points: the line fits exactly.', '0.000')
    // minimum reached: the remaining two points cannot be removed
    expect(container.querySelectorAll('[role="button"][aria-label^="Remove point"]').length).toBe(0)
    fireEvent.click(container.querySelectorAll('[role="button"][aria-label^="Point"]')[0])
    has(container, 'At least 2 points are required.')
    noBad(container)
  })
  it('i3-2 defaults and error types', () => {
    const { container } = render(<UC19Visual id="i3-2" />)
    has(container, '165.0', '0.15570', 'Small sample')
    noBad(container)
    fireEvent.change(screen.getByLabelText('Error type'), { target: { value: 'heteroskedastic' } })
    has(container, '0.16814')
    setField(/Sample size n/, '60')
    has(container, '495.0')
    expect(container.textContent).not.toContain('Small sample')
    noBad(container)
    click(/Draw again/)
    noBad(container)
    click(/Reset/)
    has(container, '165.0')
  })
})
