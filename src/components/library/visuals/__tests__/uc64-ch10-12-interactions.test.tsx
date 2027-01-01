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
const setCount = (label: RegExp | string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } })

describe('UC64 chapters 10–12: every id renders without NaN', () => {
  for (const id of VISUAL_IDS.filter((v) => /^[fi](10|11|12)-/.test(v))) {
    it(id, () => {
      const { container } = render(<UC64Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      clean(container)
    })
  }
})

describe('UC64 i10-1 leaky verifier', () => {
  it('defaults show the chapter numbers', () => {
    const { container } = render(<UC64Visual id="i10-1" />)
    for (const t of ['0.340', '+0.040', '0.794', '0.500', '0.300']) expect(container.textContent).toContain(t)
    clean(container)
  })
  it('edge states are worded', () => {
    const { container } = render(<UC64Visual id="i10-1" />)
    setField(/Sensitivity s/, '0.5')
    setField(/Specificity t/, '0.5')
    expect(container.textContent).toContain('The verifier carries no information')
    setField(/Sensitivity s/, '0.2')
    expect(container.textContent).toContain('Worse than a coin flip')
    expect(container.textContent).toContain('unreliable')
    setField(/Sensitivity s/, '1')
    setField(/Specificity t/, '1')
    expect(container.textContent).toContain('Perfect verifier')
    expect(container.textContent).toContain('any p')
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('0.340')
  })
})

describe('UC64 i10-2 variance', () => {
  it('defaults and edge states', () => {
    const { container } = render(<UC64Visual id="i10-2" />)
    for (const t of ['0.4944', '0.1657', '0.0843', '0.0530', '0.0431', '0.1039', '33.7%']) expect(container.textContent).toContain(t)
    setField(/Tasks with p = 0\.5/, '0')
    expect(container.textContent).toContain('Trials add nothing')
    setField(/Tasks with p = 0 \(/, '0')
    setField(/Tasks with p = 1/, '0')
    expect(container.textContent).toContain('Add at least one task')
    clean(container)
  })
})

describe('UC64 i11-1 filter', () => {
  it('defaults and warnings', () => {
    const { container } = render(<UC64Visual id="i11-1" />)
    for (const t of ['0.800', '$200.00', '$0.444', '$0.556']) expect(container.textContent).toContain(t)
    setField(/False-accept rate/, '0.9')
    expect(container.textContent).toContain('More than half of what you would train on is wrong')
    expect(container.textContent).toContain('$0.556')
    setField(/Filter sensitivity/, '0')
    setField(/False-accept rate/, '0')
    expect(container.textContent).toContain('The filter keeps nothing')
    expect(container.textContent).toContain('no good examples')
    // the mandated wording itself contains "undefined", so only check for numeric garbage here
    expect(container.textContent).not.toMatch(/NaN|Infinity/)
  })
})

describe('UC64 i11-2 flywheel', () => {
  it('defaults', () => {
    const { container } = render(<UC64Visual id="i11-2" />)
    for (const t of ['0.629, 0.736, 0.815', '0.922', '1257.1, 1472.2', '0.129', '0.80']) expect(container.textContent).toContain(t)
    setField(/Label accuracy/, '0.5')
    expect(container.textContent).toContain('Labels are no better than chance')
    clean(container)
  })
  it('ceiling is clamped above q0 with a note', () => {
    const { container } = render(<UC64Visual id="i11-2" />)
    setField(/Start quality/, '0.95')
    setField(/Ceiling qmax/, '0.9')
    expect(container.textContent).toContain('must be at least q0 + 0.01')
    clean(container)
  })
})

describe('UC64 i12-1 useful groups', () => {
  it('defaults and uniform groups', () => {
    const { container } = render(<UC64Visual id="i12-1" />)
    for (const t of ['0.5695', '1.76', '0.3438', '0.9922']) expect(container.textContent).toContain(t)
    setField(/success probability per rollout/, '1')
    expect(container.textContent).toContain('No useful groups: every group is uniform')
    expect(container.textContent).toContain('none')
    clean(container)
  })
})

describe('UC64 i12-2 agreement and audit', () => {
  it('defaults, preset, edge states', () => {
    const { container } = render(<UC64Visual id="i12-2" />)
    for (const t of ['0.8500', '0.6500', '0.5714', '0.8600', '0.9000', '0.8000', '0.6200', '0.6000']) expect(container.textContent).toContain(t)
    click(/Load 82% agreement/)
    expect(container.textContent).toContain('0.8200')
    expect(container.textContent).toContain('0.0000')
    setCount(/^a: both keep/, '0')
    setCount(/^b: A keeps/, '0')
    setCount(/^c: A drops/, '0')
    setCount(/^d: both drop/, '0')
    expect(container.textContent).toContain('Enter at least one item')
    setCount(/^TP/, '0')
    setCount(/^FN/, '0')
    expect(container.textContent).toContain('Needs both good and bad human labels')
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('0.5714')
  })
})
