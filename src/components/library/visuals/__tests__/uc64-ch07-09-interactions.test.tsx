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

describe('UC64 chapters 7–9: every id renders without NaN', () => {
  for (const id of VISUAL_IDS.filter((v) => /^[fi][789]-/.test(v))) {
    it(id, () => {
      const { container } = render(<UC64Visual id={id} />)
      expect(container.querySelector('figure')).not.toBeNull()
      clean(container)
    })
  }
})

describe('UC64 i7-1 eviction policy', () => {
  it('default state, then Apply policy evicts the five oldest (T = 4,150, 51.9 %)', () => {
    const { container } = render(<UC64Visual id="i7-1" />)
    expect(container.textContent).toContain('Total T = 9,200 tokens (115.0 percent of W)')
    expect(container.textContent).toContain('Window overflow')
    click('Apply policy')
    expect(container.textContent).toContain('Total T = 4,150 tokens (51.9 percent of W)')
    expect(container.textContent).toContain('Queue holds 2 messages (1,700 tokens)')
    expect(container.textContent).toContain('Recall storage holds 5 messages (5,100 tokens)')
    expect(container.textContent).toContain('Evictions so far: 1')
    expect(container.textContent).toContain('Summary regenerations: 1')
    click('Apply policy')
    expect(container.textContent).toContain('Nothing to evict')
    click(/Reset to defaults/)
    expect(container.textContent).toContain('Total T = 9,200 tokens')
    clean(container)
  })
  it('beta at or above alpha disables the policy buttons with a message', () => {
    const { container } = render(<UC64Visual id="i7-1" />)
    setField(/Target beta/, '0.9')
    expect(container.textContent).toContain('Target must be below trigger')
    expect((screen.getByRole('button', { name: 'Apply policy' }) as HTMLButtonElement).disabled).toBe(true)
    expect((screen.getByRole('button', { name: 'Add message' }) as HTMLButtonElement).disabled).toBe(true)
  })
})

describe('UC64 i7-2 memory ranking', () => {
  it('defaults rank C first; relevance x3 ranks A first; crossover line only at defaults', () => {
    const { container } = render(<UC64Visual id="i7-2" />)
    expect(container.textContent).toContain('1.8658')
    expect(container.textContent).toContain('Top memory: C')
    expect(container.textContent).toContain('A overtakes C when relevance weight is at least 1.476')
    click('Preset: relevance x3')
    expect(container.textContent).toContain('3.0392')
    expect(container.textContent).toContain('Top memory: A')
    expect(container.textContent).toContain('A overtakes C when relevance weight is at least 1.476')
    setField(/Recency weight/, '2')
    expect(container.textContent).toContain('crossover shown only for default weights')
    clean(container)
  })
  it('all-zero weights and no decay show their states', () => {
    const { container } = render(<UC64Visual id="i7-2" />)
    setField(/Recency weight/, '0')
    setField(/Importance weight/, '0')
    setField(/Relevance weight/, '0')
    expect(container.textContent).toContain('All weights are zero: scores are tied')
    click(/Reset to defaults/)
    setField(/Decay rho/, '1')
    expect(container.textContent).toContain('No decay: recency does not discriminate')
  })
})

describe('UC64 i8-1 team model', () => {
  it('default readouts', () => {
    const { container } = render(<UC64Visual id="i8-1" />)
    for (const t of ['Team time T = 62.5 min', 'Speedup = 1.92', 'Break-even overhead = 67.5 min', 'Tokens: single 22,000, orchestrated 40,000, swarm 46,000', 'Channels = 4', 'Team is faster']) expect(container.textContent).toContain(t)
    click('Swarm')
    expect(container.textContent).toContain('Channels = 6')
    clean(container)
  })
  it('one agent with overhead is slower; p = 0 and overhead warnings', () => {
    const { container } = render(<UC64Visual id="i8-1" />)
    setField(/Agents n/, '1')
    expect(container.textContent).toContain('Team is slower than one agent')
    setField(/Parallel fraction p/, '0')
    expect(container.textContent).toContain('Nothing can be parallelised: speedup is at most 1')
    clean(container)
  })
})

describe('UC64 i8-2 collisions', () => {
  it('defaults 40.4 percent, three agents 81.0, isolation switch, certain case', () => {
    const { container } = render(<UC64Visual id="i8-2" />)
    expect(container.textContent).toContain('Collision probability = 40.4 percent')
    expect(container.textContent).toContain('Expected shared files per pair = k squared / m = 0.45')
    expect(container.textContent).toContain('Isolation off: conflicting edits overwrite silently')
    click('Isolation on')
    expect(container.textContent).toContain('Isolation on: overlaps appear as merge conflicts after the run (count:')
    setField(/Agents n/, '3')
    expect(container.textContent).toContain('Collision probability = 81.0 percent')
    setField(/Files in the repository m/, '10')
    setField(/Files per agent k/, '4')
    expect(container.textContent).toContain('More files requested than exist: collision is certain')
    expect(container.textContent).toContain('Collision probability = 100.0 percent')
    clean(container)
  })
})

describe('UC64 i9-1 Beta surrogate', () => {
  it('defaults, record, undo, nothing to undo, thompson', () => {
    const { container } = render(<UC64Visual id="i9-1" />)
    for (const t of ['Beta(8, 4)', '0.667', '0.131', '0.175', 'Leading pair by mean: (I1, D2)', 'Total examples recorded: 20']) expect(container.textContent).toContain(t)
    click('Record minibatch')
    expect(container.textContent).toContain('Total examples recorded: 25')
    click('Undo last')
    expect(container.textContent).toContain('Total examples recorded: 20')
    for (let i = 0; i < 4; i++) click('Undo last')
    click('Undo last')
    expect(container.textContent).toContain('Nothing to undo')
    click(/Reset to defaults/)
    click(/Suggest next pair/)
    expect(container.textContent).toContain('Suggested pair')
    expect(container.textContent).toContain('Total examples recorded: 20')
    clean(container)
  })
  it('lowering B below k reduces k with a note', () => {
    const { container } = render(<UC64Visual id="i9-1" />)
    setField(/Batch size B/, '2')
    expect(container.textContent).toContain('Successes reduced to the batch size')
  })
})

describe('UC64 i9-2 GRPO', () => {
  it('defaults: mean, std, advantages, objective, clipped status', () => {
    const { container } = render(<UC64Visual id="i9-2" />)
    for (const t of ['Mean = 0.3333', 'Standard deviation (population) = 0.4714', '1.4142, −0.7071, −0.7071, 1.4142, −0.7071, −0.7071', 'Sum of advantages = 0.0000', 'Mean of squared advantages = 1.0000', 'ρÂ = 1.8385', 'Clipped term = 1.6971', 'Objective term = 1.6971', 'clipped: zero gradient']) expect(container.textContent).toContain(t)
    clean(container)
  })
  it('sample standard deviation and equal rewards', () => {
    const { container } = render(<UC64Visual id="i9-2" />)
    click('sample')
    expect(container.textContent).toContain('Standard deviation (sample) = 0.5164')
    expect(container.textContent).toContain('1.2910')
    expect(container.textContent).toContain('Mean of squared advantages = 0.8333')
    click('All correct')
    expect(container.textContent).toContain('All rewards equal: zero advantage, this group gives no gradient')
    expect(container.textContent).toContain('Objective term = 0.0000')
    clean(container)
  })
})
