import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC05Visual from '../uc05'
import { VISUAL_IDS } from '../uc05-ids'

afterEach(cleanup)
// "undefined" is legitimate prose in two worded states ("doubling time undefined", "the slope y/x is undefined").
const clean = (c: HTMLElement) => expect((c.textContent ?? '').replace(/time undefined|is undefined/g, '')).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC05 ch1–3: every figure renders real numbers and exposes an accessible name', () => {
  for (const id of VISUAL_IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC05Visual id={id} />)
      clean(container)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"], div[role="img"]').length).toBeGreaterThan(0)
      for (const svg of container.querySelectorAll('svg')) {
        if (svg.getAttribute('aria-hidden') !== 'true') expect(svg.getAttribute('aria-label') ?? '').not.toBe('')
      }
    })
  }
  it('unknown ids render nothing', () => {
    const { container } = render(<UC05Visual id="f9-9" />)
    expect(container.innerHTML).toBe('')
  })
})

describe('UC05 ch1 interactives', () => {
  it('i1-1 defaults: T = 1.733, y(5) = 14.778; k = 0 and y0 = 0 get worded states', () => {
    const { container } = render(<UC05Visual id="i1-1" />)
    expect(container.textContent).toContain('T = 1.733')
    expect(container.textContent).toContain('y(5) = 14.778')
    setField(/Rate k/, '0')
    expect(container.textContent).toContain('k = 0: y′ = 0, y is constant; no doubling time')
    clean(container)
    click(/Reset/)
    setField(/Starting value y0/, '0')
    expect(container.textContent).toContain('y0 = 0: the constant solution y = 0; doubling time undefined')
    clean(container)
  })
  it('i1-1 decay shows a half-life; slow growth puts the marker beyond the window', () => {
    const { container } = render(<UC05Visual id="i1-1" />)
    setField(/Rate k/, '-0.5')
    expect(container.textContent).toContain('T½ = 1.386')
    setField(/Rate k/, '0.05')
    expect(container.textContent).toContain('beyond the plotted interval')
    clean(container)
  })
  it('i1-2 defaults: a/k = 200.0, t_e = 1.386, extinction; edge states', () => {
    const { container } = render(<UC05Visual id="i1-2" />)
    expect(container.textContent).toContain('200.0')
    expect(container.textContent).toContain('1.386 years')
    expect(container.textContent).toContain('below equilibrium: extinction')
    setField(/Starting population x0/, '200')
    expect(container.textContent).toContain('at equilibrium: stays constant')
    setField(/Starting population x0/, '300')
    expect(container.textContent).toContain('above equilibrium: grows without bound')
    setField(/Starting population x0/, '0')
    expect(container.textContent).toContain('already extinct at t = 0')
    expect(container.textContent).toContain('0.000 years')
    setField(/Harvest a/, '0')
    expect(container.textContent).toContain('no harvesting: pure exponential growth')
    clean(container)
  })
})

describe('UC05 ch2 interactives', () => {
  it('i2-1 starts with the nullcline and adds isoclines up to 9; clicking draws a solution and reports the end', () => {
    const { container } = render(<UC05Visual id="i2-1" />)
    expect(container.textContent).toContain('Isoclines shown (slope m): 0 (nullcline)')
    for (let i = 1; i <= 12; i++) {
      setField(/Slope m of the isocline/, String(Math.max(-4, Math.min(4, (i % 8) * 0.5 - 2))))
      click(/Add isocline/)
    }
    clean(container)
    const rect = container.querySelector('rect[fill="transparent"]') as SVGRectElement
    expect(rect).not.toBeNull()
    expect(screen.getByRole('button', { name: /Clear solutions/ })).toBeDisabled()
    fireEvent.pointerDown(rect, { clientX: 100, clientY: 100, pointerId: 1 })
    fireEvent.pointerUp(rect, { clientX: 100, clientY: 100, pointerId: 1 })
    expect(container.textContent).toMatch(/starts at \(/)
    expect(container.textContent).toMatch(/exists for all x in the window|blows up near x = /)
    clean(container)
    click(/Clear solutions/)
    expect(container.textContent).toContain('none yet')
  })
  it('i2-1 keyboard: arrows move the pointer, Enter draws; every equation renders without NaN', () => {
    const { container } = render(<UC05Visual id="i2-1" />)
    const group = screen.getByRole('group', { name: /Isocline plot/ })
    fireEvent.keyDown(group, { key: 'ArrowRight' })
    expect(container.textContent).toMatch(/\(x, y\) = \(0\.25, 0\.00\)/)
    fireEvent.keyDown(group, { key: 'Enter' })
    expect(container.textContent).toMatch(/starts at \(0\.25, 0\.00\)/)
    for (const label of ['y′ = x − 2y', 'y′ = x − y', 'y′ = y² − x²', 'y′ = y']) {
      fireEvent.change(screen.getByRole('combobox', { name: /Equation/ }), { target: { value: String(['y′ = y² − x', 'y′ = x − 2y', 'y′ = x − y', 'y′ = y² − x²', 'y′ = y'].indexOf(label) + 1) } })
      clean(container)
    }
    expect(container.textContent).toContain('y′ = y')
  })
  it('i2-1: for y′ = y the isocline m = 2 is the line y = 2 (never an error); an equation change clears solutions', () => {
    const { container } = render(<UC05Visual id="i2-1" />)
    fireEvent.change(screen.getByRole('combobox', { name: /Equation/ }), { target: { value: '5' } })
    setField(/Slope m of the isocline/, '2')
    expect(container.textContent).not.toContain('no points of this isocline')
    setField(/Slope m of the isocline/, '4')
    click(/Add isocline/)
    fireEvent.change(screen.getByRole('combobox', { name: /Equation/ }), { target: { value: '4' } })
    clean(container)
  })
  it('i2-2 defaults: 0.655360, 0.735759, 0.080399 too low', () => {
    const { container } = render(<UC05Visual id="i2-2" />)
    expect(container.textContent).toContain('0.655360')
    expect(container.textContent).toContain('0.735759')
    expect(container.textContent).toContain('0.080399 (too low)')
  })
  it('i2-2: Halve h shows the error ratio ≈ 2 for Euler; Step reveals one point at a time; Reset restores', () => {
    const { container } = render(<UC05Visual id="i2-2" />)
    click(/Halve h/)
    expect(container.textContent).toMatch(/error ratio 2\.09 \(about 2\)/)
    click(/Step$/)
    expect(container.querySelectorAll('tbody tr')).toHaveLength(2)
    click(/Show all steps/)
    expect(container.querySelectorAll('tbody tr')).toHaveLength(11)
    click(/Reset/)
    expect(container.textContent).toContain('0.655360')
    expect(container.textContent).not.toContain('error ratio 2.09')
    clean(container)
  })
  it('i2-2: Heun and RK4 are selectable; problem 5 at X = 1 says the exact solution blows up; problem 3 renders', () => {
    const { container } = render(<UC05Visual id="i2-2" />)
    fireEvent.click(screen.getByRole('checkbox', { name: 'Heun' }))
    fireEvent.click(screen.getByRole('checkbox', { name: 'RK4' }))
    clean(container)
    fireEvent.change(screen.getByRole('combobox', { name: /Problem/ }), { target: { value: '5' } })
    expect(container.textContent).toContain('exact solution does not exist at x = 1')
    expect(container.textContent).toContain('it blows up at x = 1.00')
    clean(container)
    fireEvent.change(screen.getByRole('combobox', { name: /Problem/ }), { target: { value: '3' } })
    setField(/Target X/, '7')
    setField(/Step size h/, '0.5')
    clean(container)
    expect(container.textContent).toMatch(/run off to infinity|polygon has run off/)
  })
  it('i2-2: no method selected gives a worded message, not an empty crash', () => {
    const { container } = render(<UC05Visual id="i2-2" />)
    fireEvent.click(screen.getByRole('checkbox', { name: 'Euler' }))
    expect(container.textContent).toContain('Select at least one method')
    clean(container)
  })
})

describe('UC05 ch3 interactives', () => {
  it('i3-1 defaults: x(1) = 1.4060, x(0) = 1.0000, peak 0.5518, substitution check 0.0000', () => {
    const { container } = render(<UC05Visual id="i3-1" />)
    expect(container.textContent).toContain('1.4060')
    expect(container.textContent).toContain('1.0000')
    expect(container.textContent).toContain('t = 0.5, 0.5518')
    expect(container.textContent).toContain('0.0000')
  })
  it('i3-1 edge cases: trough, no exponential part, null input; the homogeneous family toggle', () => {
    const { container } = render(<UC05Visual id="i3-1" />)
    setField(/Exponential part b/, '-3')
    expect(container.textContent).toContain('Trough of the exponential-part response')
    setField(/Exponential part b/, '0')
    expect(container.textContent).toContain('no exponential part')
    setField(/Constant part a/, '0')
    expect(container.textContent).toContain('null input, null response')
    clean(container)
    setField(/Homogeneous coefficient c/, '2')
    fireEvent.click(screen.getByRole('button', { name: 'On' }))
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('1.4060')
  })
  it('i3-2 defaults reproduce the root beer readouts', () => {
    const { container } = render(<UC05Visual id="i3-2" />)
    const t = container.textContent ?? ''
    expect(t).toContain('0.333 per hour')
    expect(t).toContain('18.00 °F')
    expect(t).toContain('42.00 °F')
    expect(t).toContain('−10.00 °F')
    expect(t).toContain('13.82 hours (beyond the plotted window)')
    expect(t).toContain('59.89 °F')
    expect(t).toContain('63.00 °F')
    expect(t).not.toContain('Phase delay')
  })
  it('i3-2 edge cases: oscillation readouts appear for b > 0; no lag for a = 0; C = 0 gets its worded state', () => {
    const { container } = render(<UC05Visual id="i3-2" />)
    setField(/Oscillation amplitude b/, '6')
    expect(container.textContent).toContain('Phase delay')
    setField(/Oscillation amplitude b/, '0')
    setField(/Ramp slope a/, '0')
    expect(container.textContent).toContain('no lag')
    setField(/Initial temperature x0/, '60')
    setField(/Outside base temperature T0/, '60')
    expect(container.textContent).toContain('initial value equals the steady state, no transient')
    setField(/Time constant/, '10')
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('59.89 °F')
  })
})
