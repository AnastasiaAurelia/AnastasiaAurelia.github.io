import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC08Visual from '../uc08'
import { VISUAL_IDS } from '../uc08-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC08 chapters 16–18: every static figure and interactive renders', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi]1[678]-/.test(id))
  it('has 15 ids for chapters 16–18', () => expect(ids).toHaveLength(15))
  for (const id of ids) {
    it(`${id} renders a figure with an accessible svg and no NaN`, () => {
      const { container } = render(<UC08Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"], div[role="img"], ul[role="tree"]').length).toBeGreaterThan(0)
      noBad(container)
    })
  }
})

describe('UC08 i16-1 branch and bound', () => {
  it('k = 1 readouts, then Run to end gives the verified k = 11 state', () => {
    const { container } = render(<UC08Visual id="i16-1" />)
    let t = container.textContent!
    expect(t).toContain('−12.2872')
    expect(t).toContain('10.400')
    expect(t).toContain('0.0 of 4.8')
    click(/Run to end/)
    t = container.textContent!
    expect(t).toContain('−2.3337')
    expect(t).toContain('−1.8945')
    expect(t).toContain('0.439')
    expect(t).toContain('3.6 of 4.8')
    expect(t).toContain('converged')
    expect(t).toContain('lies in [L, U]: yes')
    noBad(container)
  })
  it('Step advances one iteration; Reset run returns to k = 1', () => {
    const { container } = render(<UC08Visual id="i16-1" />)
    click(/^Step$/)
    expect(container.textContent).toContain('−5.4676')
    click(/Reset run/)
    expect(container.textContent).toContain('−12.2872')
  })
  it('a too-small K warns and a run that prunes everything is flagged as a wrong certificate', () => {
    const { container } = render(<UC08Visual id="i16-1" />)
    setField(/Lipschitz constant K/, '2')
    setField(/Tolerance ε/, '0.05')
    expect(container.textContent).toContain('K is below the proved bound 13/3')
    click(/Run to end/)
    expect(container.textContent).toContain('all leaves pruned: L = U')
    expect(container.textContent).toContain('WRONG CERTIFICATE')
    expect(container.textContent).toContain('lies in [L, U]: NO')
    noBad(container)
  })
  it('turning pruning off keeps every leaf; reset restores the defaults', () => {
    const { container } = render(<UC08Visual id="i16-1" />)
    click(/^off$/)
    click(/Run to end/)
    expect(container.textContent).toContain('0.0 of 4.8')
    click(/Reset to defaults/)
    expect(container.textContent).toContain('−12.2872')
  })
})

describe('UC08 f16-2 coverage tree', () => {
  it('lists the global bounds after each split', () => {
    const { container } = render(<UC08Visual id="f16-2" />)
    const t = container.textContent!
    expect(t).toContain('8.667')
    expect(t).toContain('split 4 (E)')
  })
})

describe('UC08 i17-1 robust region', () => {
  it('default readouts (box, ρ = 0.5)', () => {
    const { container } = render(<UC08Visual id="i17-1" />)
    const t = container.textContent!
    expect(t).toContain('robust optimum x⋆ = (1.0000, 1.0000)')
    expect(t).toContain('robust value = 2.0000')
    expect(t).toContain('nominal value = 2.6667')
    expect(t).toContain('price of robustness = 25.00%')
    expect(t).toContain('worst u for row 1 at x⋆ = (0.5000, 0.5000)')
    noBad(container)
  })
  it('disk, diamond (tie) and ρ = 0 states', () => {
    const { container } = render(<UC08Visual id="i17-1" />)
    click(/disk/)
    expect(container.textContent).toContain('robust value = 2.1580')
    expect(container.textContent).toContain('price of robustness = 19.07%')
    click(/diamond/)
    expect(container.textContent).toContain('robust value = 2.2857')
    expect(container.textContent).toContain('tie: any point on the edge')
    setField(/Radius ρ/, '0')
    expect(container.textContent).toContain('ρ = 0: no uncertainty, robust problem = nominal problem')
    noBad(container)
  })
  it('rejects a radius outside [0, 1] instead of clamping; sampling and resample work', () => {
    const { container } = render(<UC08Visual id="i17-1" />)
    setField(/Radius ρ/, '1.5')
    expect(container.textContent).toContain('radius must be between 0 and 1')
    expect(container.textContent).toContain('robust value = 2.0000')
    const resample = screen.getByRole('button', { name: /Resample/ }) as HTMLButtonElement
    expect(resample.disabled).toBe(true)
    click(/Sample data/)
    expect(resample.disabled).toBe(false)
    expect(container.querySelectorAll('line').length).toBeGreaterThan(80)
    click(/Resample/)
    click(/Reset to defaults/)
    noBad(container)
  })
})

describe('UC08 i18-1 portfolio', () => {
  it('default readouts at ε = 0.05', () => {
    const { container } = render(<UC08Visual id="i18-1" />)
    const t = container.textContent!
    for (const s of ['1.6449', '0.2912', '0.9814', '2.0627', '0.2589', '0.9610', '2.4477', '0.2401', '0.9425', '0.01957', '0.007188', '2.55', '6.96']) expect(t).toContain(s)
    noBad(container)
  })
  it('ε = 0.5 shows the κ = 0 and corner states; ε above 0.5 is rejected with the worded message', () => {
    const { container } = render(<UC08Visual id="i18-1" />)
    setField(/Allowed failure probability/, '0.5')
    expect(container.textContent).toContain('κ = 0: the guarantee is only the median; t* = mean')
    expect(container.textContent).toContain('corner: all in asset 1')
    setField(/Allowed failure probability/, '0.7')
    expect(container.textContent).toContain('ε > 0.5 makes the exact constraint non-convex; maximum is 0.5')
    noBad(container)
  })
  it('toggles hide curves and reset restores everything', () => {
    const { container } = render(<UC08Visual id="i18-1" />)
    click(/show MGF/)
    expect(screen.getByRole('button', { name: /show MGF/ }).getAttribute('aria-pressed')).toBe('false')
    setField(/Allowed failure probability/, '0.01')
    click(/Reset to defaults/)
    expect(screen.getByRole('button', { name: /show MGF/ }).getAttribute('aria-pressed')).toBe('true')
    expect(container.textContent).toContain('0.2912')
  })
})

describe('UC08 i18-2 tail bounds', () => {
  it('defaults n = 50, t = 15', () => {
    const { container } = render(<UC08Visual id="i18-2" />)
    const t = container.textContent!
    expect(t).toContain('exact tail = 0.01642')
    expect(t).toContain('Hoeffding = 0.1054')
    expect(t).toContain('Cantelli = 0.1818')
    expect(t).toContain('normal approximation = 0.01695')
    expect(t).toContain('ratio Hoeffding/exact = 6.4')
    noBad(container)
  })
  it('lowering n re-bounds t; a tiny tail is shown as < 1e-8; the normal-below-truth note appears', () => {
    const { container } = render(<UC08Visual id="i18-2" />)
    setField(/n \(number of signs\)/, '10')
    expect(container.textContent).toContain('Hoeffding = 0.0067') // exp(−100/20) at t = 10 = 0.006738
    setField(/n \(number of signs\)/, '200')
    setField(/threshold t/, '200')
    expect(container.textContent).toContain('exact tail = < 1e-8')
    setField(/threshold t/, '60')
    expect(container.textContent).toContain('normal approximation is below the truth here: it is not a bound')
    click(/Reset to defaults/)
    expect(container.textContent).toContain('exact tail = 0.01642')
    noBad(container)
  })
})
