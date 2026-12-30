import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC13Visual from '../uc13'
import { VISUAL_IDS } from '../uc13-ids'

afterEach(cleanup)
const noBad = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

const IDS = ['f13-1', 'i13-2', 'f13-2', 'f13-3', 'f13-4', 'i13-1']

describe('UC13 ch13 — every id is registered and renders real numbers', () => {
  it('ids are in VISUAL_IDS', () => {
    for (const id of IDS) expect(VISUAL_IDS as readonly string[]).toContain(id)
  })
  for (const id of IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC13Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      expect(container.querySelector('svg, table, ol')).not.toBeNull()
      noBad(container)
    })
  }
})

describe('UC13 ch13 interactives', () => {
  it('i13-1 default readouts, no-debt note, salvage toggle, reset', () => {
    const { container } = render(<UC13Visual id="i13-1" />)
    for (const t of ['11.75%', '14.53%', '11.01%', '−1.22', '−0.72', '15.96', '1.07', '−0.15', '0.68', '−0.54', '−0.05', '+0.52', '9.96%']) expect(container.textContent).toContain(t)
    expect(container.textContent).toContain('reject')
    expect(container.textContent).toContain('accept')
    click(/^On$/)
    expect(container.textContent).toContain('−1.51')
    click(/^Off$/)
    setField(/Debt share w/, '0')
    expect(container.textContent).toContain('no extra debt: APV = NPV')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('15.96')
    expect(container.textContent).not.toContain('no extra debt')
  })
  it('i13-2 default readouts, threshold, too-close message, reset', () => {
    const { container } = render(<UC13Visual id="i13-2" />)
    for (const t of ['668.57', '600.00', '+68.57', '12.00%', '10.00', '6.69x', '1.34', '660.0', '415.13']) expect(container.textContent).toContain(t)
    setField(/Net assets/, '660')
    expect(container.textContent).toContain('growth has no effect on value')
    setField(/Net assets/, '630')
    expect(container.textContent).toContain('timing effect')
    setField(/Net assets/, '700')
    expect(container.textContent).toContain('growth destroys value')
    setField(/Growth rate g/, '8')
    setField(/Discount rate k/, '8')
    expect(container.textContent).toContain('g is too close to k')
    expect(container.textContent).not.toContain('Threshold N*')
    noBad(container)
    click(/Reset/)
    expect(container.textContent).toContain('668.57')
  })
})
