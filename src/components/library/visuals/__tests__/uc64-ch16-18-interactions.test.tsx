import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC64Visual from '../uc64'
import { VISUAL_IDS } from '../uc64-ids'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC64 chapters 16–18: every id renders without NaN', () => {
  for (const id of VISUAL_IDS.filter((v) => /^[fi](16|17|18)-/.test(v))) {
    it(id, () => {
      const { container } = render(<UC64Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      clean(container)
    })
  }
})

describe('UC64 i16-1 cascading failures', () => {
  it('defaults', () => {
    const { container } = render(<UC64Visual id="i16-1" />)
    for (const t of ['0.7515', '0.9000', '0.7500', '0.6000', '0.0000', '0.1485', 'lambda = 0: each step is independent']) expect(container.textContent).toContain(t)
  })
  it('edge states', () => {
    const { container } = render(<UC64Visual id="i16-1" />)
    setField(/Slip probability/, '0.5')
    setField(/r_P/, '1')
    expect(container.textContent).toContain('lambda below 0: the clean probability oscillates around s')
    clean(container)
    setField(/Slip probability/, '0')
    setField(/r_K/, '0')
    expect(container.textContent).toContain('p + r = 0: the chain never leaves its start; clean probability stays 1')
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('0.7515')
  })
})

describe('UC64 i16-2 step budget', () => {
  it('defaults and cap choice', () => {
    const { container } = render(<UC64Visual id="i16-2" />)
    for (const t of ['50 tasks (50%)', '2,580', '$103.20', '$2.064']) expect(container.textContent).toContain(t)
    fireEvent.click(screen.getByRole('button', { name: '100' }))
    for (const t of ['77 tasks (77%)', '5,130', '$205.20', '$2.665']) expect(container.textContent).toContain(t)
    click(/Reset/)
    expect(container.textContent).toContain('$2.064')
  })
  it('zero price', () => {
    const { container } = render(<UC64Visual id="i16-2" />)
    setField(/Cost per step/, '0')
    expect(container.textContent).toContain('$0.000')
    expect(container.textContent).toContain('there is no minimum')
    expect(container.textContent).not.toMatch(/NaN|Infinity|undefined/)
  })
})

describe('UC64 i17-1 interrupt decision', () => {
  it('defaults', () => {
    const { container } = render(<UC64Visual id="i17-1" />)
    for (const t of ['0.2857', '0.100', '−0.100', '0.200', 'INTERRUPT']) expect(container.textContent).toContain(t)
  })
  it('edge states', () => {
    const { container } = render(<UC64Visual id="i17-1" />)
    setField(/Confidence P/, '0.2')
    expect(container.textContent).toContain('STAY QUIET')
    setField(/C_FP/, '0')
    expect(container.textContent).toContain('P star = 0: always interrupt')
    setField(/Confidence P/, '0')
    expect(container.textContent).toContain('INDIFFERENT')
    clean(container)
  })
})

describe('UC64 i17-2 threshold sweep', () => {
  it('defaults', () => {
    const { container } = render(<UC64Visual id="i17-2" />)
    for (const t of ['0.625', '0.833', '0.714', '3.250', '4.500', '−1.500', '4.000', 'TP 5', 'FP 3', 'FN 1', 'TN 1']) expect(container.textContent).toContain(t)
  })
  it('nothing flagged and all-zero costs', () => {
    const { container } = render(<UC64Visual id="i17-2" />)
    setField(/Threshold tau/, '1')
    expect(container.textContent).toContain('n/a')
    clean(container)
    setField(/Benefit B/, '0')
    setField(/C_FP/, '0')
    setField(/C_FN/, '0')
    expect(container.textContent).toContain('All utilities are zero; choose positive costs.')
    click(/Reset/)
    click(/Set tau to theory/)
    expect(container.textContent).toContain('3.250')
  })
})

describe('UC64 i18-1 comparison', () => {
  it('defaults', () => {
    const { container } = render(<UC64Visual id="i18-1" />)
    for (const t of ['0.800 [0.627, 0.905]', '0.600 [0.423, 0.754]', '0.200', '0.1155', '1.73', '0.083', '79']) expect(container.textContent).toContain(t)
  })
  it('60 tasks, clamping and edge states', () => {
    const { container } = render(<UC64Visual id="i18-1" />)
    setField(/Tasks per system/, '60')
    setField(/Agent successes/, '48')
    setField(/Baseline successes/, '36')
    for (const t of ['2.45', '0.014', '[0.682, 0.882]', '[0.474, 0.714]']) expect(container.textContent).toContain(t)
    setField(/Tasks per system/, '30')
    expect(container.textContent).toContain('agent successes lowered from 48 to 30')
    clean(container)
    expect(container.textContent).toContain('SE = 0: all tasks agree, no test possible')
    setField(/Agent successes/, '18')
    setField(/Baseline successes/, '18')
    expect(container.textContent).toContain('no gap: n_req not defined')
    setField(/Agent successes/, '10')
    expect(container.textContent).toContain('Baseline is ahead')
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('0.083')
  })
})
