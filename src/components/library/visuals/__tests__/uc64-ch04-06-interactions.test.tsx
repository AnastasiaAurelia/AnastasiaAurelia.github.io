import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC64Visual from '../uc64'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC64 i4-1 Toolformer filter', () => {
  it('defaults: KEPT with the check numbers', () => {
    const { container } = render(<UC64Visual id="i4-1" />)
    for (const t of ['3.4021', '3.5567', '1.1261', '2.2761', 'KEPT']) expect(container.textContent).toContain(t)
    clean(container)
  })
  it('Unhelpful call preset is discarded; Pittsburgh restores', () => {
    const { container } = render(<UC64Visual id="i4-1" />)
    click('Unhelpful call')
    expect(container.textContent).toContain('3.1589')
    expect(container.textContent).toContain('0.2433')
    expect(container.textContent).toContain('DISCARDED')
    click('Pittsburgh example')
    expect(container.textContent).toContain('2.2761')
  })
  it('rejects an out-of-range probability and keeps the previous value', () => {
    const { container } = render(<UC64Visual id="i4-1" />)
    setField('A: p(Steel)', '0')
    expect(screen.getByRole('alert').textContent).toBe('Enter a probability between 0.001 and 1')
    expect((screen.getByRole('textbox', { name: 'A: p(Steel)' }) as HTMLInputElement).value).toBe('0.02')
    expect(container.textContent).toContain('3.4021')
    clean(container)
  })
})

describe('UC64 i4-2 pass@k', () => {
  it('defaults 5/14 and 1', () => {
    const { container } = render(<UC64Visual id="i4-2" />)
    expect(container.textContent).toContain('5/14 = 0.3571')
    expect(container.textContent).toContain('0.4219')
    clean(container)
  })
  it('k above c shows the explicit zero state; lowering n lowers c with a note', () => {
    const { container } = render(<UC64Visual id="i4-2" />)
    setField(/Successes c/, '2')
    setField(/Draws k/, '3')
    expect(container.textContent).toContain('0 (only c successes exist)')
    expect(container.textContent).toContain('9/14 = 0.6429')
    setField(/Trials n/, '1')
    expect(container.textContent).toContain('c was lowered to n')
    clean(container)
  })
})

describe('UC64 i5-1 and i5-2', () => {
  it('i5-1 defaults', () => {
    const { container } = render(<UC64Visual id="i5-1" />)
    for (const t of ['150,000', 'over budget by 118,000 tokens', '1,030', '16,667', '0.67 percent']) expect(container.textContent).toContain(t)
    clean(container)
  })
  it('i5-1 output that fits', () => {
    const { container } = render(<UC64Visual id="i5-1" />)
    setField(/Output size C/, '3000')
    expect(container.textContent).toContain('Output fits; no truncation')
    expect(container.textContent).toContain('100.00 percent')
    clean(container)
  })
  it('i5-2 defaults and f = 0', () => {
    const { container } = render(<UC64Visual id="i5-2" />)
    for (const t of ['18.68', '11.11', 'at most 11.10', '0.9900', '0.3487', '$0.37']) expect(container.textContent).toContain(t)
    setField(/Failure probability/, '0')
    expect(container.textContent).toContain('every strategy costs exactly m executions')
    clean(container)
  })
  it('i5-2 explosive restart shows the cap wording', () => {
    const { container } = render(<UC64Visual id="i5-2" />)
    setField(/Activities m/, '30')
    setField(/Failure probability/, '0.5')
    expect(container.textContent).toContain('more than 10,000')
    clean(container)
  })
})

describe('UC64 i6-1 compaction', () => {
  it('defaults', () => {
    const { container } = render(<UC64Visual id="i6-1" />)
    expect(container.textContent).toContain('3,990')
    expect(container.textContent).toContain('44,500')
    expect(container.textContent).toContain('2,290')
    expect(container.textContent).toContain('g = 3')
    clean(container)
  })
  it('summarise only and none', () => {
    const { container } = render(<UC64Visual id="i6-1" />)
    click('summarise only')
    expect(container.textContent).toContain('38,200')
    click('none')
    expect(container.textContent).toContain('28,260')
    expect(container.textContent).toContain('53')
    clean(container)
  })
  it('budget that cannot hold the kept steps', () => {
    const { container } = render(<UC64Visual id="i6-1" />)
    setField(/Kept steps k/, '8')
    setField(/Budget B/, '2000')
    expect(container.textContent).toContain('The budget cannot hold: kept steps and summary alone exceed it. Lower k or r, or raise B.')
    clean(container)
  })
})

describe('UC64 i6-2 majority voting', () => {
  it('defaults', () => {
    const { container } = render(<UC64Visual id="i6-2" />)
    for (const t of ['0.7840', '0.8369', '+0.1369']) expect(container.textContent).toContain(t)
    clean(container)
  })
  it('edge-case notes', () => {
    const { container } = render(<UC64Visual id="i6-2" />)
    setField(/Per-call accuracy/, '0.5')
    expect(container.textContent).toContain('No gain: P_n = 0.5 for every n.')
    setField(/Per-call accuracy/, '0.3')
    expect(container.textContent).toContain('Voting lowers accuracy')
    click('on')
    setField(/Fraction/, '1')
    expect(container.textContent).toContain('Fully correlated: accuracy stays at p.')
    clean(container)
  })
})
