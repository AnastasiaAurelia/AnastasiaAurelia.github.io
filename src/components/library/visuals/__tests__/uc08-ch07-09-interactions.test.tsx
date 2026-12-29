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

describe('UC08 chapters 7–9: every static figure and interactive renders', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi][789]-/.test(id))
  it('has 22 ids for chapters 7–9', () => expect(ids).toHaveLength(22))
  for (const id of ids) {
    it(`${id} renders a figure with an accessible svg or role=img block and no NaN`, () => {
      const { container } = render(<UC08Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"], div[role="img"]').length).toBeGreaterThan(0)
      noBad(container)
    })
  }
})

describe('UC08 i8-1 two plants', () => {
  it('default dual readouts at K = 5', () => {
    const { container } = render(<UC08Visual id="i8-1" />)
    const t = container.textContent!
    expect(t).toContain('λ(5) = 13.2813')
    expect(t).toContain('x₁ + x₂ = 9.9609')
    expect(t).toContain('unmet demand D − x₁ − x₂ = 0.0391')
    expect(t).toContain('g(λ(5)) = 66.6656')
    expect(t).toContain('feasible cost a₁² + 2a₂² = 66.6668')
    expect(t).toContain('p⋆ = 2D²/3 = 66.6667')
    expect(t).toContain('= 0.0011')
  })
  it('primal method readouts and default step switch', () => {
    const { container } = render(<UC08Visual id="i8-1" />)
    click('primal allocation')
    const t = container.textContent!
    expect(t).toContain('t(5) = −1.6240')
    expect(t).toContain('feasible cost a₁² + 2a₂² = 66.6721')
    expect(t).toContain('= 0.0055')
    noBad(container)
  })
  it('a too-large step shows the worded warning and never NaN', () => {
    const { container } = render(<UC08Visual id="i8-1" />)
    setField(/Step size α/, '3')
    setField(/Evaluations K/, '40')
    expect(container.textContent).toContain('step too large: the iteration diverges or oscillates')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('λ(5) = 13.2813')
  })
})

describe('UC08 i8-2 rate control', () => {
  it('default readouts at K = 10', () => {
    const { container } = render(<UC08Visual id="i8-2" />)
    const t = container.textContent!
    expect(t).toContain('λ(10) = (1.7046, 0.6363)')
    expect(t).toContain('f(10) = (0.4272, 0.5867, 1.5716)')
    expect(t).toContain('−g(λ(10)) = −0.9546')
    expect(t).toContain('U(f_feas) = −0.9586; U⋆ = −0.9548')
    expect(t).toContain('gap (upper − lower) = 0.0041')
    expect(t).toContain('max (Rf − c)ᵢ = 0.0139')
  })
  it('α = 2 stops at the first update with the worded message', () => {
    const { container } = render(<UC08Visual id="i8-2" />)
    setField(/Step size α/, '2')
    expect(container.textContent).toContain('price reached 0: the log-utility flow is unbounded')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).not.toContain('price reached 0')
  })
})

describe('UC08 i9-1 damped rotation', () => {
  it('default readouts', () => {
    const { container } = render(<UC08Visual id="i9-1" />)
    const t = container.textContent!
    expect(t).toContain('= 0.7071')
    expect(t).toContain('distance ‖x^N‖₂ = 9.77×10⁻⁴')
    expect(t).toContain('residual ‖F(x^N) − x^N‖₂ = 1.38×10⁻³')
  })
  it('θ = 1, θ = 0, φ = 0 and φ = 180 status lines', () => {
    const { container } = render(<UC08Visual id="i9-1" />)
    setField(/Damping θ/, '1')
    expect(container.textContent).toContain('No damping: plain iteration')
    setField(/Damping θ/, '0')
    expect(container.textContent).toContain('θ = 0: the iterate never moves')
    setField(/Damping θ/, '0.5')
    setField(/Angle φ/, '0')
    expect(container.textContent).toContain('φ = 0: F is the identity')
    setField(/Angle φ/, '180')
    expect(container.textContent).toContain('Factor 0: the first damped step lands exactly on the fixed point')
    expect(container.textContent).toContain('< 1e-12')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('9.77×10⁻⁴')
  })
})

describe('UC08 i9-2 gradient vs proximal point', () => {
  it('default readouts', () => {
    const { container } = render(<UC08Visual id="i9-2" />)
    const t = container.textContent!
    expect(t).toContain('1 − λa = −2.0000')
    expect(t).toContain('1/(1 + λa) = 0.2500')
    expect(t).toContain('x_gd⁽ᴷ⁾ = 1.02×10³')
    expect(t).toContain('x_pp⁽ᴷ⁾ = 9.54×10⁻⁷')
    expect(t).toContain('threshold 2/a = 1.0000')
    expect(t).toContain('gradient: diverges')
  })
  it('special cases and overflow message', () => {
    const { container } = render(<UC08Visual id="i9-2" />)
    setField(/Step size λ/, '0.5')
    expect(container.textContent).toContain('gradient step lands on the minimizer in one step')
    setField(/Step size λ/, '1')
    expect(container.textContent).toContain('oscillates between +x0 and −x0 forever')
    setField(/Step size λ/, '3')
    setField(/Curvature a/, '10')
    setField(/Iterations K/, '30')
    expect(container.textContent).toContain('> 1e15 (diverged)')
    setField(/Start x⁰/, '0')
    expect(container.textContent).toContain('start is the minimizer')
    noBad(container)
  })
})
