import { describe, expect, it } from 'vitest'
import markdown from '../your-pay-is-a-price.md?raw'
import { parseArticle, type Block } from '../parse-article-markdown'
import { PAY_PRICE_VISUALS } from '@/components/long-form/pay-price-visual-ids'

const sections = parseArticle(markdown)
const all = (blocks: Block[]): Block[] => blocks.flatMap((b) => (b.type === 'callout' ? [b, ...all(b.blocks)] : [b]))
const blocks = sections.flatMap((s) => all(s.blocks))

describe('Your Pay Is a Price', () => {
  it('opens with the two logos and ends with references', () => {
    expect(sections[0].id).toBe('two-logos-and-an-offer-letter')
    expect(sections.at(-1)?.id).toBe('references')
  })

  it('references every implemented visual exactly once, in figure order', () => {
    const ids = blocks.filter((b) => b.type === 'visual').map((b) => (b.type === 'visual' ? b.id : ''))
    expect(ids).toEqual(PAY_PRICE_VISUALS)
  })

  it('renders all seven numbered equations as display math', () => {
    const eq = blocks.filter((b) => b.type === 'heading' && b.level === 4 && b.text.startsWith('Equation '))
    expect(eq).toHaveLength(7)
    expect(blocks.filter((b) => b.type === 'math').length).toBeGreaterThanOrEqual(9)
  })

  it('contains no stray HTML comments, no unbalanced display math and no private paths or pipeline names', () => {
    const comments = markdown.match(/<!--.*?-->/g) ?? []
    expect(comments.every((c) => /^<!-- visual:[\w-]+ -->$/.test(c))).toBe(true)
    expect((markdown.match(/^\$\$$/gm) ?? []).length % 2).toBe(0)
    expect(markdown).not.toMatch(/\/home\/|bie-projects|EXTRACTED\.txt|corpus\/|Book Intelligence/)
  })
})
