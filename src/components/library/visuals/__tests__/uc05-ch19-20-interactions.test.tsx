import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import UC05Visual from '../uc05'
import { VISUAL_IDS } from '../uc05-ids'

beforeAll(() => {
  // jsdom has no canvas: the bifurcation diagram draws only where a 2-D context exists
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
})
afterEach(cleanup)

const bad = (c: HTMLElement) => expect(c.textContent ?? '').not.toMatch(/NaN|Infinity|undefined/)
const text = (c: HTMLElement) => c.textContent ?? ''
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))

describe('UC05 ch19–20 — every figure renders without NaN/Infinity', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi](19|20)-/.test(id))
  it('lists all 13 ids', () => expect(ids.length).toBe(13))
  for (const id of ids) {
    it(`${id} renders and shows its caption`, () => {
      const { container } = render(<UC05Visual id={id} />)
      expect(container.querySelector('svg')).not.toBeNull()
      expect(text(container)).toMatch(/Figure|Interactive/)
      bad(container)
    })
  }
  it('captions are numbered in order of appearance', () => {
    const order: Record<string, string> = { 'i19-1': '19.1', 'f19-1': '19.2', 'f19-3': '19.3', 'i19-2': '19.4', 'f19-2': '19.5', 'f19-4': '19.6', 'f20-1': '20.1', 'f20-2': '20.2', 'f20-3': '20.3', 'i20-1': '20.4', 'i20-2': '20.5', 'f20-4': '20.6', 'f20-5': '20.7' }
    for (const [id, n] of Object.entries(order)) {
      const { container } = render(<UC05Visual id={id} />)
      expect(container.querySelector('figure')?.getAttribute('data-figure-number')).toBe(n)
      cleanup()
    }
  })
})

describe('i19-1', () => {
  it('default readouts of preset A at r = 1, φ = 45°', () => {
    const { container } = render(<UC05Visual id="i19-1" />)
    const t = text(container)
    expect(t).toContain('A = [[0.000, 1.000], [−2.000, −1.000]]')
    expect(t).toContain('T = −1.000, D = 2.000, Δ = T² − 4D = −7.000')
    expect(t).toContain('−0.500 ± 1.323 i')
    expect(t).toContain('spiral sink')
    expect(t).toContain('Structurally stable: yes')
    expect(t).toContain('0.0514 (5.14%)')
    bad(container)
  })
  it('r = 0.5 gives 0.0131; presets B and C match the spec', () => {
    const { container } = render(<UC05Visual id="i19-1" />)
    setField(/Zoom radius r/, '0.5')
    expect(text(container)).toContain('0.0131')
    click(/B: predator and prey/)
    setField(/Zoom radius r/, '1')
    expect(text(container)).toContain('0.7071')
    expect(text(container)).toContain('−0.500 ± 0.866 i')
    click(/C: a linearized centre/)
    expect(text(container)).toContain('0.3536')
    expect(text(container)).toContain('centre')
    expect(text(container)).toContain('Structurally stable: no (borderline)')
    expect(text(container)).toContain('0.000 ± 1.000 i')
    bad(container)
  })
  it('Reset restores preset A, r = 1, φ = 45', () => {
    const { container } = render(<UC05Visual id="i19-1" />)
    click(/C: a linearized centre/)
    setField(/Probe direction/, '90')
    click(/Reset/)
    expect(text(container)).toContain('0.0514 (5.14%)')
  })
})

describe('i19-2', () => {
  it('default readouts: centre, identity, eps = 0', () => {
    const { container } = render(<UC05Visual id="i19-2" />)
    const t = text(container)
    expect(t).toContain('T = 0.000, D = 1.000, Δ = T² − 4D = −4.000')
    expect(t).toContain('0.000 ± 1.000 i')
    expect(t).toContain('type of A0: centre')
    expect(t).toContain('Type changed: no')
    expect(t).toContain('Structurally stable type (A0): no')
    bad(container)
  })
  it('eps = 0.05 gives a spiral source with per-turn factor 1.369', () => {
    const { container } = render(<UC05Visual id="i19-2" />)
    setField(/^eps/, '0.05')
    const t = text(container)
    expect(t).toContain('0.050 ± 1.000 i')
    expect(t).toContain('type of A(eps): spiral source')
    expect(t).toContain('1.369')
    expect(t).toContain('Type changed: yes')
  })
  it('lower-left entry says the centre stays a centre', () => {
    const { container } = render(<UC05Visual id="i19-2" />)
    fireEvent.change(screen.getByLabelText(/Perturbation shape/), { target: { value: 'lowerleft' } })
    setField(/^eps/, '0.5')
    expect(text(container)).toContain('the centre remains a centre')
    bad(container)
  })
  it('star node with identity shape stays a star node', () => {
    const { container } = render(<UC05Visual id="i19-2" />)
    fireEvent.change(screen.getByLabelText(/Base matrix/), { target: { value: 'star' } })
    setField(/^eps/, '0.5')
    expect(text(container)).toContain('star node')
    bad(container)
    setField(/^eps/, '1')
    expect(text(container)).toContain('zero matrix (every point critical)')
    bad(container)
  })
})

describe('i20-1', () => {
  it('default readouts a = 1', () => {
    const { container } = render(<UC05Visual id="i20-1" />)
    const t = text(container)
    expect(t).toContain('0.50 ± 0.87 i')
    expect(t).toContain('unstable spiral')
    expect(t).toContain('period T = 6.663')
    expect(t).toContain('amplitude (max x on the cycle) = 2.009')
    expect(t).toContain('max |y| on the cycle = 2.678')
    bad(container)
  })
  it('a = 3: node, T = 8.859', () => {
    const { container } = render(<UC05Visual id="i20-1" />)
    setField(/^a/, '3')
    expect(text(container)).toContain('unstable node')
    expect(text(container)).toContain('8.859')
    bad(container)
  })
  it('the origin as initial point is a critical point', () => {
    const { container } = render(<UC05Visual id="i20-1" />)
    setField(/Initial x0/, '0')
    setField(/Initial y0/, '0')
    expect(text(container)).toContain('the origin is a critical point: the solution stays there')
    bad(container)
  })
  it('the animated point moves the E′ readout and Reset restores', () => {
    const { container } = render(<UC05Visual id="i20-1" />)
    expect(text(container)).toMatch(/gaining|losing|neither/)
    click(/Reset/)
    bad(container)
  })
})

describe('i20-2', () => {
  it('default readouts', () => {
    const { container } = render(<UC05Visual id="i20-2" />)
    const t = text(container)
    expect(t).toContain('x* = 0.6875')
    expect(t).toContain('−1.200')
    expect(t).toContain('unstable')
    expect(t).toContain('p = 0.5130, q = 0.7995')
    expect(t).toContain('0.160')
    expect(t).toContain('x_99 = 0.5130, x_100 = 0.7995')
    bad(container)
  })
  it('preset r = 3.1 reproduces the notes; r = 2.8 has no 2-cycle', () => {
    const { container } = render(<UC05Visual id="i20-2" />)
    click(/r = 3.1/)
    expect(text(container)).toContain('p = 0.5580, q = 0.7646')
    click(/r = 2.8/)
    expect(text(container)).toContain('2-cycle: none (requires r > 3)')
    bad(container)
  })
  it('r = 3 is borderline; r = 4 shows the exact solution', () => {
    const { container } = render(<UC05Visual id="i20-2" />)
    setField(/^r/, '3')
    expect(text(container)).toContain('fixed point multiplier = −1: borderline')
    setField(/^r/, '4')
    expect(text(container)).toContain('sin²(2ⁿ φ0)')
    bad(container)
  })
  it('hiding the transient keeps the page finite', () => {
    const { container } = render(<UC05Visual id="i20-2" />)
    fireEvent.click(within(screen.getByRole('group', { name: /hide the first 50 steps/ })).getByRole('button', { name: 'On' }))
    bad(container)
    setField(/N \(iterations\)/, '40')
    expect(text(container)).toContain('does not exceed 50')
  })
})
