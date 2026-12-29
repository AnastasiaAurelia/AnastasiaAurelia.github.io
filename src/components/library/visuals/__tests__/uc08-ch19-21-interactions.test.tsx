import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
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

describe('UC08 chapters 19–21: every static figure and interactive renders', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi](19|20|21)-/.test(id))
  it('has 20 ids for chapters 19–21', () => expect(ids).toHaveLength(20))
  for (const id of ids) {
    it(`${id} renders a figure with an accessible svg and no NaN`, () => {
      const { container } = render(<UC08Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"], div[role="img"]').length).toBeGreaterThan(0)
      noBad(container)
    })
  }
})

describe('UC08 i19-1 watch MPC plan, act once, re-plan', () => {
  it('defaults: costs, smallest T and first move', () => {
    const { container } = render(<UC08Visual id="i19-1" />)
    const t = container.textContent!
    expect(t).toContain('1.92905')
    expect(t).toContain('1.92889')
    expect(t).toContain('−0.3000')
    expect(t).toMatch(/Smallest feasible T\s*4/)
    noBad(container)
  })
  it('a horizon that is too short shows the infeasible message instead of the plots', () => {
    const { container } = render(<UC08Visual id="i19-1" />)
    setField(/Horizon T/, '3')
    expect(container.textContent).toContain('Infeasible: x(T) = 0 cannot be reached with |u| ≤ umax in T steps (need T ≥ ceil(|z|/umax)')
    expect(container.querySelector('svg[role="img"]')).toBeNull()
    noBad(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('1.92905')
  })
  it('z = 0 gives zero costs and a zero plan', () => {
    const { container } = render(<UC08Visual id="i19-1" />)
    setField(/Initial state z/, '0')
    expect(container.textContent).toContain('0.00000')
    expect(container.textContent).not.toContain('Infeasible')
    noBad(container)
  })
})

describe('UC08 i19-2 scalar LQ stochastic control', () => {
  it('defaults match the worked example', () => {
    const { container } = render(<UC08Visual id="i19-2" />)
    const t = container.textContent!
    for (const v of ['1.61538', '1.02500', '−0.61538', '2.64038', '0.62500', '0.25000']) expect(t).toContain(v)
    noBad(container)
  })
  it('W changes J* but not the gains; a > 1 shows the unstable note', () => {
    const { container } = render(<UC08Visual id="i19-2" />)
    setField(/W \(noise variance\)/, '0.5')
    expect(container.textContent).toContain('3.66538')
    expect(container.textContent).toContain('−0.61538')
    setField(/^a$/, '1.5')
    expect(container.textContent).toContain('unstable plant: P_t grows with T')
    noBad(container)
  })
})

describe('UC08 i20-1 ridge against lasso', () => {
  it('scalar defaults', () => {
    const { container } = render(<UC08Visual id="i20-1" />)
    const t = container.textContent!
    for (const v of ['1.5000', '2.0000', '2.2500', '2.5000']) expect(t).toContain(v)
    noBad(container)
  })
  it('thresholded and no-penalty messages', () => {
    const { container } = render(<UC08Visual id="i20-1" />)
    setField(/Data value y/, '0.5')
    expect(container.textContent).toContain('lasso: exactly 0 (thresholded)')
    setField(/Penalty weight λ/, '0')
    expect(container.textContent).toContain('no penalty')
    noBad(container)
  })
  it('group mode defaults and switched-off block', () => {
    const { container } = render(<UC08Visual id="i20-1" />)
    click('group')
    let t = container.textContent!
    for (const v of ['5.0000', '(1.8000, 2.4000)', '3.0000', '8.0000']) expect(t).toContain(v)
    setField(/Penalty weight λ/, '6')
    t = container.textContent!
    expect(t).toContain('block switched off: x* = (0, 0)')
    noBad(container)
    click(/Reset to defaults/)
    expect(container.textContent).toContain('2.2500')
  })
})

describe('UC08 i20-2 activation patterns', () => {
  it('dataset A at 45 degrees', () => {
    const { container } = render(<UC08Visual id="i20-2" />)
    const t = container.textContent!
    for (const v of ['2.8284', '4.2426', '0.7071', '(1,1,1)', 'R1', '4 (bound 6)']) expect(t).toContain(v)
    noBad(container)
  })
  it('dataset B has six patterns; angle 180 gives pattern (0,0,0)', () => {
    const { container } = render(<UC08Visual id="i20-2" />)
    click(/B general position/)
    expect(container.textContent).toContain('6 (bound 6)')
    setField(/Angle of w/, '200')
    expect(container.textContent).toContain('(0,0,0)')
    noBad(container)
  })
  it('a point on a boundary line prints the tie message', () => {
    const { container } = render(<UC08Visual id="i20-2" />)
    setField(/Angle of w/, '90')
    expect(container.textContent).toMatch(/on a boundary line: a tie/)
    noBad(container)
  })
})

describe('UC08 i21-1 Langevin step size', () => {
  it('defaults', () => {
    const { container } = render(<UC08Visual id="i21-1" />)
    const t = container.textContent!
    for (const v of ['0.9375', '4.129032', '4.0000', '3.23 %', '15.5']) expect(t).toContain(v)
    noBad(container)
  })
  it('ε a ≥ 4 is unstable and draws no stationary law; 3.5 < ε a < 4 warns', () => {
    const { container } = render(<UC08Visual id="i21-1" />)
    setField(/Precision a/, '0.5')
    setField(/Step size ε/, '8')
    expect(container.textContent).toContain('unstable: ε a ≥ 4, the chain does not converge')
    noBad(container)
    click(/Reset to defaults/)
    setField(/Step size ε/, '7.5')
    setField(/Precision a/, '0.5')
    expect(container.textContent).toContain('bias above 700 %')
    noBad(container)
  })
})

describe('UC08 i21-2 annealed Langevin', () => {
  it('readouts at the defaults', () => {
    const { container } = render(<UC08Visual id="i21-2" />)
    const t = container.textContent!
    for (const v of ['100.0000', '0.0100', '0.5000', '1.0690', '7.262×10⁻⁴']) expect(t).toContain(v)
    noBad(container)
  })
  it('σ_min ≥ σ_max disables Run and says why', () => {
    const { container } = render(<UC08Visual id="i21-2" />)
    setField(/Largest noise/, '1')
    setField(/Smallest noise/, '1')
    expect(container.textContent).toContain('need sigma_min < sigma_max')
    expect((screen.getByRole('button', { name: /^Run$/ }) as HTMLButtonElement).disabled).toBe(true)
  })
  it('Step to next level advances the level indicator', () => {
    const { container } = render(<UC08Visual id="i21-2" />)
    expect(container.textContent).toContain('0 of 10')
    click(/Step to next level/)
    expect(container.textContent).toContain('1 of 10')
    noBad(container)
  })
  it('Run reaches the last level and recovers a right-hand weight near 0.2', async () => {
    const { container } = render(<UC08Visual id="i21-2" />)
    click(/^Run$/)
    await waitFor(() => expect(container.textContent).toContain('10 of 10'), { timeout: 60000 })
    const m = /target 0\.2\)\s*(0\.\d+)/.exec(container.textContent!)
    expect(m).not.toBeNull()
    expect(Math.abs(Number(m![1]) - 0.2)).toBeLessThan(0.05)
    noBad(container)
  }, 90000)
})
