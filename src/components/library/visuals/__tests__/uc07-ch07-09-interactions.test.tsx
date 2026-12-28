import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC07Visual from '../uc07'
import { VISUAL_IDS } from '../uc07-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC07 chapters 7–9: every static figure and interactive renders', () => {
  const ids = VISUAL_IDS.filter((id) => /^[fi][789]-/.test(id))
  it('has 19 ids for chapters 7–9', () => expect(ids).toHaveLength(19))
  for (const id of ids) {
    it(`${id} renders a figure without NaN`, () => {
      const { container } = render(<UC07Visual id={id} />)
      expect(container.querySelector('figure, [data-figure], svg, table')).not.toBeNull()
      noBad(container)
    })
  }
})

describe('UC07 i7-1 branch and bound stepper', () => {
  it('default run to the end: 9 LPs, incumbent 49 at (0, 1, 1, 0), gap 0', () => {
    const { container } = render(<UC07Visual id="i7-1" />)
    expect(container.textContent).toContain('LPs solved: 0')
    click(/Step/)
    expect(container.textContent).toContain('Node 1: zLP = 60, x = (0, 0, 1, 5/6), branched on x4')
    expect(container.textContent).toContain('Best bound U = 60')
    expect(container.textContent).toContain('Incumbent: none')
    expect(container.textContent).toContain('Gap U − zI = infinite')
    click(/Run to end/)
    const t = container.textContent!
    expect(t).toContain('LPs solved: 9')
    expect(t).toContain('zI = 49 at x = (0, 1, 1, 0)')
    expect(t).toContain('Best bound U = 49')
    expect(t).toContain('Gap U − zI = 0.00')
    expect(screen.getByRole('button', { name: 'Finished' })).toBeDisabled()
    noBad(container)
  })
  it('best bound finds 45 first; capacity 14 solves at the root; reset clears', () => {
    const { container } = render(<UC07Visual id="i7-1" />)
    click(/Best bound/)
    click(/Run to end/)
    expect(container.textContent).toContain('LPs solved: 9')
    setField(/Capacity b/, '14')
    expect(container.textContent).toContain('LPs solved: 0')
    click(/Run to end/)
    expect(container.textContent).toContain('LPs solved: 1')
    expect(container.textContent).toContain('Solved at the root')
    click(/Reset/)
    expect(container.textContent).toContain('LPs solved: 0')
    noBad(container)
  })
  it('rounding toggle is replaced by a worded note for non-integer data', () => {
    const { container } = render(<UC07Visual id="i7-1" />)
    const cell = screen.getByRole('textbox', { name: /Values c row 1, column 1/ })
    fireEvent.change(cell, { target: { value: '21.5' } })
    fireEvent.blur(cell)
    expect(container.textContent).toContain('rounding needs integer values')
  })
})

describe('UC07 i7-2 Gomory cuts', () => {
  it('defaults, cut from row 1, undo, rounded cut reaches (2, 2)', () => {
    const { container } = render(<UC07Visual id="i7-2" />)
    let t = container.textContent!
    expect(t).toContain('(x1, x2) = (9/5, 14/5)')
    expect(t).toContain('z_LP = 11')
    expect(t).toContain('Cuts added: 0')
    click(/Cut from row 1/)
    t = container.textContent!
    expect(t).toContain('x1 + x2 ≤ 13/3')
    expect(t).toContain('(17/9, 22/9)')
    expect(t).toContain('95/9')
    click(/Undo last cut/)
    expect(container.textContent).toContain('Cuts added: 0')
    noBad(container)
  })
  it('rounded x1 + x2 ≤ 4 gives the integral optimum', () => {
    const { container } = render(<UC07Visual id="i7-2" />)
    const group = screen.getByRole('group', { name: 'Round the cut in x-space' })
    fireEvent.click(group.querySelectorAll('button')[1])
    click(/Cut from row 1/)
    expect(container.textContent).toContain('LP optimum is integral')
    expect(container.textContent).toContain('(x1, x2) = (2, 2)')
    expect(screen.getByRole('button', { name: /Cut from row 2/ })).toBeDisabled()
    click(/Reset/)
    expect(container.textContent).toContain('Cuts added: 0')
    noBad(container)
  })
})

describe('UC07 i8-1 Dijkstra stepper', () => {
  it('run to the end, back, default readouts', () => {
    const { container } = render(<UC07Visual id="i8-1" />)
    expect(container.textContent).toContain('LIST = {1 (0)}')
    click(/Step/)
    expect(container.textContent).toContain('Selected node: 1')
    click(/Run to end/)
    const t = container.textContent!
    expect(t).toContain('Shortest path to node 7: 1, 3, 4, 6, 7 (length 8)')
    expect(t).toContain('shortest path tree length 13')
    expect(screen.getByRole('button', { name: 'Finished' })).toBeDisabled()
    click(/Back/)
    expect(container.textContent).toContain('Iterations done: 6')
    noBad(container)
  })
  it('editing an arc resets the run; the negative banner appears', () => {
    const { container } = render(<UC07Visual id="i8-1" />)
    click(/Run to end/)
    setField(/Length of arc \(1,2\)/, '1')
    expect(container.textContent).toContain('Iterations done: 0')
    click(/Run to end/)
    expect(container.textContent).toContain('length 7')
    const g = screen.getByRole('group', { name: 'Allow negative lengths' })
    fireEvent.click(g.querySelectorAll('button')[1])
    expect(container.textContent).toContain("Dijkstra's algorithm may give wrong answers with negative lengths")
    noBad(container)
  })
})

describe('UC07 i8-2 memory', () => {
  it('defaults and the invalid-range messages', () => {
    const { container } = render(<UC07Visual id="i8-2" />)
    const t = container.textContent!
    expect(t).toContain('100,000,000')
    expect(t).toContain('80,000')
    expect(t).toContain('1250.0')
    expect(t).toContain('0.08 %')
    setField(/Roads m/, '20')
    expect(container.textContent).toContain('cannot be connected')
    click(/Use lecture example/)
    expect(container.textContent).toContain('1250.0')
    setField(/Nodes n/, '10')
    expect(container.textContent).toContain('More roads than node pairs')
    noBad(container)
  })
})

describe('UC07 i9-1 push flow around a cycle', () => {
  it('base state, reference pushes and infeasible pushes', () => {
    const { container } = render(<UC07Visual id="i9-1" />)
    let t = container.textContent!
    expect(t).toContain('base optimal flow, cost 51')
    expect(t).toContain('Cycle cost κ = −1')
    expect(t).toContain('[−2.0, 0.0]')
    setField(/Push θ/, '-0.5')
    t = container.textContent!
    expect(t).toContain('51.5')
    expect(t).toContain('not a corner: free arcs contain a cycle')
    setField(/Push θ/, '-2')
    t = container.textContent!
    expect(t).toContain('53.0')
    expect(t).toContain('corner (basic feasible solution)')
    setField(/Push θ/, '3')
    t = container.textContent!
    expect(t).toContain('infeasible: arc (1,2) would carry 7.0, outside [0, 4]')
    expect(t).toContain('not defined (infeasible)')
    click(/^C2$/)
    setField(/Push θ/, '0')
    expect(container.textContent).toContain('this cycle is blocked in both directions at the optimum')
    click(/Reset/)
    expect(container.textContent).toContain('base optimal flow, cost 51')
    noBad(container)
  })
})

describe('UC07 i9-2 cuts', () => {
  it('default S = {s}: capacity 12; the minimum cut {s, a, b, d}', () => {
    const { container } = render(<UC07Visual id="i9-2" />)
    expect(container.textContent).toContain('Cut capacity cap(S) = 12')
    expect(container.textContent).toContain('net = 10')
    click(/a in S/)
    click(/b in S/)
    click(/d in S/)
    expect(container.textContent).toContain('Cut capacity cap(S) = 10')
    expect(container.textContent).toContain('minimum cut: capacity equals the flow value')
    expect(container.textContent).toContain('Gap cap(S) − 10 = 0')
    click(/Reset/)
    expect(container.textContent).toContain('Cut capacity cap(S) = 12')
    noBad(container)
  })
  it('clicking s or t is explained', () => {
    const { container } = render(<UC07Visual id="i9-2" />)
    fireEvent.click(screen.getByRole('button', { name: 'Node s' }))
    expect(container.textContent).toContain('s is always in S, t is always in T')
  })
})
