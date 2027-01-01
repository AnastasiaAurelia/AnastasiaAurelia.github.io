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

describe('UC64 chapters 13–15: every id renders without NaN', () => {
  for (const id of VISUAL_IDS.filter((v) => /^[fi](13|14|15)-/.test(v))) {
    it(id, () => {
      const { container } = render(<UC64Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      clean(container)
    })
  }
})

describe('UC64 i13-1 turn cap', () => {
  it('defaults and the no-solution state', () => {
    const { container } = render(<UC64Visual id="i13-1" />)
    for (const t of ['0.70', '11.5', '28,750', '41,071']) expect(container.textContent).toContain(t)
    setField(/Turn cap T/, '2')
    expect(container.textContent).toContain('no task solved')
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('41,071')
  })
})

describe('UC64 i13-2 gap noise', () => {
  it('defaults', () => {
    const { container } = render(<UC64Visual id="i13-2" />)
    for (const t of ['0.0458', '0.0470', '+0.030', '0.0657', '0.457', '0.648', '[−0.099, 0.159]', '1,841', 'gap within noise']) expect(container.textContent).toContain(t)
  })
  it('edge states', () => {
    const { container } = render(<UC64Visual id="i13-2" />)
    setField(/p2/, '0.7')
    expect(container.textContent).toContain('no gap to detect')
    setField(/p1/, '1')
    setField(/p2/, '0')
    expect(container.textContent).toContain('zero observed variance')
    clean(container)
    setField(/p1/, '0.7')
    setField(/p2/, '0.6')
    setField(/Tasks per agent/, '5000')
    expect(container.textContent).toContain('gap larger than noise at the 95% level')
    clean(container)
  })
})

describe('UC64 i14-1 position bias', () => {
  it('defaults', () => {
    const { container } = render(<UC64Visual id="i14-1" />)
    for (const t of ['70.0%', '45.0%', '62.5%', '0.575', '3.6 standard errors', 'Judge is unreliable on this task']) expect(container.textContent).toContain(t)
    setField(/Sample size multiplier/, '50')
    expect(container.textContent).toContain('25.3 standard errors')
  })
  it('empty and zero-SE states', () => {
    const { container } = render(<UC64Visual id="i14-1" />)
    for (const l of [/n_AA/, /n_BB/, /n_F/, /n_S/]) setField(l, '0')
    expect(container.textContent).toContain('Enter at least one prompt')
    clean(container)
    setField(/n_AA/, '10')
    expect(container.textContent).toContain('standard error is 0: all verdicts agree')
    clean(container)
  })
})

describe('UC64 i14-2 pass@k explorer', () => {
  it('defaults and Agent B', () => {
    const { container } = render(<UC64Visual id="i14-2" />)
    for (const t of ['50.0%', '83.3%', '16.7%', '[0.150, 0.850]']) expect(container.textContent).toContain(t)
    click('Agent B')
    expect(container.textContent).not.toContain('83.3%')
    expect(container.textContent).not.toContain('Wilson')
    clean(container)
    click(/Reset/)
    expect(container.textContent).toContain('83.3%')
  })
  it('edge states', () => {
    const { container } = render(<UC64Visual id="i14-2" />)
    setField(/Successes c1/, '4')
    setField(/Trials per task/, '3')
    expect(container.textContent).toContain('Successes cannot exceed trials')
    clean(container)
    click(/Reset/)
    setField(/Attempts k/, '4')
    expect(container.textContent).toContain('0.0% (never all k succeed)')
    setField(/Trials per task/, '2')
    expect(container.textContent).toContain('k cannot exceed n')
    clean(container)
  })
})

describe('UC64 i15-1 harness gate', () => {
  it('defaults, mode switch and rule editing', () => {
    const { container } = render(<UC64Visual id="i15-1" />)
    expect(container.textContent).toContain('slips past the rules')
    const stats = () => container.textContent ?? ''
    expect(stats()).toMatch(/denied3approval prompts5ran5/)
    click('Auto')
    expect(stats()).toMatch(/denied3approval prompts0ran5/)
    fireEvent.change(screen.getByLabelText('Deny rule 1'), { target: { value: 'rmtree|\\brm\\s+-[a-z]*r' } })
    expect(stats()).toMatch(/denied4/)
    expect(stats()).not.toContain('slips past the rules')
    fireEvent.change(screen.getByLabelText('Deny rule 2'), { target: { value: '(' } })
    expect(stats()).toContain('invalid pattern: not applied')
    fireEvent.change(screen.getByLabelText('Deny rule 3'), { target: { value: '' } })
    expect(stats()).toContain('empty: ignored')
    clean(container)
    click(/Reset/)
    expect(stats()).toMatch(/denied3approval prompts5ran5/)
  })
  it('empty list', () => {
    const { container } = render(<UC64Visual id="i15-1" />)
    for (let i = 0; i < 8; i++) fireEvent.click(screen.getAllByRole('button', { name: 'Remove' })[0])
    expect(container.textContent).toContain('no commands')
    fireEvent.change(screen.getByLabelText('New command'), { target: { value: 'ls' } })
    click('Add row')
    expect(container.textContent).toContain('ls')
  })
})

describe('UC64 i15-2 layers and attempts', () => {
  it('defaults', () => {
    const { container } = render(<UC64Visual id="i15-2" />)
    for (const t of ['0.0300', '0.0000', '0.2000', '0.6415', '45']) expect(container.textContent).toContain(t)
    clean(container)
  })
  it('edge states', () => {
    const { container } = render(<UC64Visual id="i15-2" />)
    setField(/m1/, '1')
    expect(container.textContent).toContain('that layer blocks nothing')
    setField(/Success per attempt/, '0.001')
    setField(/Target probability/, '0.999')
    expect(container.textContent).toContain('more than 1000')
    clean(container)
  })
})
