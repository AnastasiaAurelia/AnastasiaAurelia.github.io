import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import UC02Visual from '../uc02'
import { VISUAL_IDS } from '../uc02-ids'

afterEach(cleanup)
const clean = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity|undefined/)
/** For deliberately worded "undefined" states: still no NaN or Infinity. */
const cleanNumbers = (c: HTMLElement) => expect(c.textContent).not.toMatch(/NaN|Infinity/)
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole('button', { name }))
const setField = (label: RegExp | string, value: string) => {
  const input = screen.getByRole('textbox', { name: label })
  fireEvent.change(input, { target: { value } })
  fireEvent.blur(input)
}

describe('UC02 ch1–3: every figure renders real numbers and exposes an accessible name', () => {
  for (const id of VISUAL_IDS) {
    it(`${id} renders`, () => {
      const { container } = render(<UC02Visual id={id} />)
      clean(container)
      expect(container.querySelector('figure')).not.toBeNull()
      const svgs = container.querySelectorAll('svg[role="img"], div[role="img"]')
      expect(svgs.length).toBeGreaterThan(0)
      for (const svg of container.querySelectorAll('svg')) {
        if (svg.getAttribute('aria-hidden') !== 'true') expect(svg.getAttribute('aria-label') ?? '').not.toBe('')
      }
    })
  }
  it('unknown ids render nothing', () => {
    expect(render(<UC02Visual id="f9-9" />).container.textContent).toBe('')
  })
})

describe('UC02 ch1 interactive states', () => {
  it('i1-1 defaults, reduction note and edge texts', () => {
    const { container } = render(<UC02Visual id="i1-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('0.6250')
    expect(t()).toContain('10/16')
    expect(t()).toContain('0.5556')
    expect(t()).toContain('5/9')
    expect(t()).toContain('0.3333 h')
    expect(t()).toContain('20 min')
    expect(t()).toContain('+0.0694')
    setField(/Patience k/, '3')
    expect(t()).toContain('patience equals the whole window: certain meeting')
    setField(/Grid size N/, '2')
    expect(t()).toContain('k was reduced to N')
    setField(/Patience k/, '0')
    expect(t()).toContain('patience 0: meeting only at exact ties')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('0.6250')
    expect(t()).not.toContain('k was reduced to N')
  })
  it('i1-2 shows "no trials yet" until Run, then the seed-1 result; Add 10 extends', () => {
    const { container } = render(<UC02Visual id="i1-2" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('no trials yet')
    expect(t()).toContain('0.3750')
    expect(t()).toContain('6/16')
    expect(t()).toContain('0.0484')
    click('Run')
    expect(t()).toContain('0.3400') // 34 of 100 for seed 1 (Python parity)
    click('Add 10 more trials')
    expect(t()).toContain('110')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('no trials yet')
  })
  it('i1-2 rejects a bad seed with a message', () => {
    render(<UC02Visual id="i1-2" />)
    setField('Seed', '0')
    expect(screen.getByText(/Seed must be a whole number from 1 to 999999/)).toBeTruthy()
  })
})

describe('UC02 ch2 interactive states', () => {
  it('i2-1 radar defaults, presets, undefined cases', () => {
    const { container } = render(<UC02Visual id="i2-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('0.1445')
    expect(t()).toContain('0.3426')
    expect(t()).toContain('990 of 2,890')
    expect(t()).toContain('0.0006')
    expect(t()).toContain('9.90')
    click('Screening test')
    expect(t()).toContain('0.0882')
    expect(t()).toContain('0.1020')
    setField(/Prior a/, '0')
    expect(t()).toContain('the evidence cannot change a certain belief')
    setField(/True-positive rate/, '0')
    setField(/False-positive rate/, '0')
    expect(t()).toContain('P(A | B) is not defined: the blip cannot happen')
    cleanNumbers(container)
    click(/Reset to defaults/)
    expect(t()).toContain('0.3426')
  })
  it('i2-2 defaults and edge cases', () => {
    const { container } = render(<UC02Visual id="i2-2" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('1.0000')
    expect(t()).toContain('0.9000')
    expect(t()).toContain('0.5000')
    expect(t()).toContain('0.4100')
    expect(t()).toContain('0.2500')
    expect(t()).toContain('independent unconditionally: no')
    setField(/Number of tosses/, '4')
    expect(t()).toContain('k reduced to n')
    setField(/Bias of coin B/, '0.9')
    expect(t()).toContain('the two coins are identical; tosses are independent unconditionally')
    expect(t()).toContain('independent unconditionally: yes')
    setField(/Bias of coin A/, '0')
    setField(/Bias of coin B/, '0')
    expect(t()).toContain('these data are impossible under both coins; the posterior is not defined')
    cleanNumbers(container)
  })
})

describe('UC02 ch3 interactive states', () => {
  it('i3-1 defaults match the spec', () => {
    const { container } = render(<UC02Visual id="i3-1" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('120')
    expect(t()).toContain('9.766e−4')
    expect(t()).toContain('0.1172')
    expect(t()).toContain('1.0000')
    setField(/Number of tosses/, '2')
    expect(t()).toContain('k reduced to n')
    setField(/Chance of heads/, '0')
    expect(t()).toContain('p = 0: heads are impossible')
    setField(/Chance of heads/, '1')
    expect(t()).toContain('p = 1: heads are certain')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('0.1172')
  })
  it('i3-2 defaults and edge cases', () => {
    const { container } = render(<UC02Visual id="i3-2" />)
    const t = () => container.textContent ?? ''
    expect(t()).toContain('0.4927')
    expect(t()).toContain('0.5073')
    expect(t()).toContain('253')
    expect(t()).toContain('m* = 23')
    setField(/Number of people/, '1')
    expect(t()).toContain('one person cannot share a birthday')
    setField(/Number of days/, '10')
    setField(/Number of people/, '50')
    expect(t()).toContain('more people than days: a shared birthday is certain (pigeonhole)')
    clean(container)
    click(/Reset to defaults/)
    expect(t()).toContain('0.5073')
  })
  it('f3-2 prints the exact counts', () => {
    const { container } = render(<UC02Visual id="f3-2" />)
    const t = (container.textContent ?? '').replace(/\u202f/g, ' ')
    expect(t).toContain('1 625 702 400')
    expect(t).toContain('178 462 987 637 760')
    expect(t).toContain('9.109e−6')
    expect(t).toContain('after rook 1: 49 safe squares')
    expect(t).toContain('after rook 2: 36 safe squares')
  })
})
