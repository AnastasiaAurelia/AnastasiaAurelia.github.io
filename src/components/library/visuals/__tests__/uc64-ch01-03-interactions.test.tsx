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

describe('UC64 ch1–3: every figure renders real numbers and exposes an accessible name', () => {
  for (const id of VISUAL_IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC64Visual id={id} />)
      clean(container)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelectorAll('svg[role="img"], div[role="img"]').length).toBeGreaterThan(0)
      for (const svg of container.querySelectorAll('svg')) {
        if (svg.getAttribute('aria-hidden') !== 'true') expect(svg.getAttribute('aria-label') ?? '').not.toBe('')
      }
    })
  }
  it('unknown ids render nothing', () => {
    expect(render(<UC64Visual id="f9-9" />).container.textContent).toBe('')
  })
})

describe('UC64 i1-1 agent loop', () => {
  it('runs to the default result', () => {
    const { container } = render(<UC64Visual id="i1-1" />)
    expect(container.textContent).toContain('status: running')
    click('Run to end')
    expect(container.textContent).toContain('790')
    expect(container.textContent).toContain('status: done')
  })
  it('budget 300 stops with token_budget at 345', () => {
    const { container } = render(<UC64Visual id="i1-1" />)
    setField(/Token budget/, '300')
    click('Run to end')
    expect(container.textContent).toContain('status: token_budget')
    expect(container.textContent).toContain('345')
  })
  it('both limits note and malformed state', () => {
    const { container } = render(<UC64Visual id="i1-1" />)
    setField(/Max turns/, '1')
    setField(/Token budget/, '300')
    click('Run to end')
    expect(container.textContent).toContain('Both limits reached: max_turns reported first')
    click(/Reset/)
    setField(/Malformed replies/, '3')
    click('Run to end')
    expect(container.textContent).toContain('status: malformed')
  })
  it('step reveals one row at a time', () => {
    const { container } = render(<UC64Visual id="i1-1" />)
    click('Step')
    expect(container.querySelectorAll('ol li').length).toBe(1)
    click('Step')
    expect(container.querySelectorAll('ol li').length).toBe(2)
  })
})

describe('UC64 i1-2 reliability', () => {
  it('defaults', () => {
    const { container } = render(<UC64Visual id="i1-2" />)
    expect(container.textContent).toContain('0.9500')
    expect(container.textContent).toContain('59.9%')
    expect(container.textContent).toContain('0.98952')
  })
  it('tiny success is worded, correlated retries note', () => {
    const { container } = render(<UC64Visual id="i1-2" />)
    setField(/Per-step success p/, '0.5')
    setField(/Steps n/, '100')
    expect(container.textContent).toContain('less than 0.1 percent')
    setField(/Retries per step k/, '2')
    click('Correlated: on')
    expect(container.textContent).toContain('Retries do not help when failures repeat')
    clean(container)
  })
})

describe('UC64 i2-1 sampling', () => {
  it('defaults and check values', () => {
    const { container } = render(<UC64Visual id="i2-1" />)
    expect(container.textContent).toContain('0.2934')
    expect(container.textContent).toContain('2.0665')
    setField(/Temperature T/, '0.5')
    expect(container.textContent).toContain('0.5485')
    expect(container.textContent).toContain('1.4751')
  })
  it('greedy disables sampling', () => {
    const { container } = render(<UC64Visual id="i2-1" />)
    setField(/Top-k/, '1')
    expect(container.textContent).toContain('greedy')
    expect(container.textContent).toContain('Only one token can be drawn')
    expect((screen.getByRole('button', { name: 'Draw 1000 samples' }) as HTMLButtonElement).disabled).toBe(true)
  })
  it('draws samples and resets', () => {
    const { container } = render(<UC64Visual id="i2-1" />)
    click('Draw 1000 samples')
    expect(container.textContent).toContain('seed 7')
    click(/Reset/)
    expect(container.textContent).not.toContain('seed 7')
    clean(container)
  })
})

describe('UC64 i2-2 voting', () => {
  it('defaults', () => {
    const { container } = render(<UC64Visual id="i2-2" />)
    expect(container.textContent).toContain('0.98976')
    expect(container.textContent).toContain('0.68256')
    expect(container.textContent).toContain('5.0x')
  })
  it('warnings', () => {
    const { container } = render(<UC64Visual id="i2-2" />)
    setField(/Per-sample accuracy/, '0.4')
    expect(container.textContent).toContain('Voting makes this worse than one sample')
    setField(/Per-sample accuracy/, '0.5')
    expect(container.textContent).toContain('Voting gives no gain')
    setField(/Per-sample accuracy/, '0.99')
    setField(/Selected k/, '24')
    expect(container.textContent).toContain('majority uses odd k')
    clean(container)
  })
})

describe('UC64 i3-1 BM25', () => {
  it('defaults', () => {
    const { container } = render(<UC64Visual id="i3-1" />)
    const t = container.textContent ?? ''
    for (const v of ['1.9446', '0.9864', '0.7147', '0.8755', 'not returned']) expect(t).toContain(v)
  })
  it('k1 = 0 ties', () => {
    const { container } = render(<UC64Visual id="i3-1" />)
    setField(/k1/, '0')
    expect(container.textContent).toContain('1.7509')
    expect(container.textContent).toContain('(tie)')
    clean(container)
  })
})

describe('UC64 i3-2 RRF', () => {
  it('defaults and reversed list', () => {
    const { container } = render(<UC64Visual id="i3-2" />)
    expect(container.textContent).toContain('Fused order: C, A, B, E, F, D')
    click('Reverse dense list')
    expect(container.textContent).toContain('0.032522')
    expect(container.textContent).toContain('tie')
    click(/Reset/)
    expect(container.textContent).toContain('Fused order: C, A, B, E, F, D')
  })
  it('k = 0 gives integer-valued first place', () => {
    const { container } = render(<UC64Visual id="i3-2" />)
    setField(/Constant k/, '0')
    expect(container.textContent).toContain('1.333333')
  })
})
