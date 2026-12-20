import { describe, expect, it } from 'vitest'
import markdown from '../you-will-earn-millions.md?raw'
import { parseArticle, type Block } from '../parse-article-markdown'
import { SALARY_MILLIONAIRE_VISUALS } from '@/components/long-form/salary-millionaire-visual-ids'

const sections = parseArticle(markdown)
const all = (blocks: Block[]): Block[] => blocks.flatMap((b) => (b.type === 'callout' ? [b, ...all(b.blocks)] : [b]))
const blocks = sections.flatMap((s) => all(s.blocks))

describe('You Will Earn Millions', () => {
  it('opens with the paradox and ends with references', () => {
    expect(sections[0].id).toBe('the-paradox-of-the-paycheck')
    expect(sections.at(-1)?.id).toBe('references')
  })

  it('references every implemented visual exactly once, in figure order', () => {
    const ids = blocks.filter((b) => b.type === 'visual').map((b) => (b.type === 'visual' ? b.id : ''))
    expect(ids).toEqual(SALARY_MILLIONAIRE_VISUALS)
  })

  it('renders all seven numbered equations as display math', () => {
    const eq = blocks.filter((b) => b.type === 'heading' && b.level === 4 && b.text.startsWith('Equation '))
    expect(eq).toHaveLength(7)
    expect(blocks.filter((b) => b.type === 'math').length).toBeGreaterThanOrEqual(10)
  })

  it('contains no stray HTML comments, no unbalanced display math and no local paths', () => {
    const comments = markdown.match(/<!--.*?-->/g) ?? []
    expect(comments.every((c) => /^<!-- visual:[\w-]+ -->$/.test(c))).toBe(true)
    expect((markdown.match(/^\$\$$/gm) ?? []).length % 2).toBe(0)
    expect(markdown).not.toMatch(/\/home\/|bie-projects|EXTRACTED\.txt|corpus\//)
  })
})
