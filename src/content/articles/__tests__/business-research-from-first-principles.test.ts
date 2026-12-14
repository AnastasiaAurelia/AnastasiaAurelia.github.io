import { describe, expect, it } from 'vitest'
import markdown from '../business-research-from-first-principles.md?raw'
import { countWords, parseArticle, slugify, type Block, type Inline } from '../parse-article-markdown'
import { BUSINESS_RESEARCH_FIGURE_NUMBERS } from '@/components/long-form/business-research-visual-ids'

const sections = parseArticle(markdown)
const allBlocks = (blocks: Block[]): Block[] =>
  blocks.flatMap((b) => (b.type === 'callout' ? [b, ...allBlocks(b.blocks)] : [b]))
const blocks = sections.flatMap((s) => allBlocks(s.blocks))

const inlines = (b: Block): Inline[] => {
  switch (b.type) {
    case 'paragraph':
      return b.children
    case 'list':
      return b.items.flat()
    case 'table':
      return [...b.header.flat(), ...b.rows.flat(2)]
    case 'callout':
      return b.title ?? []
    default:
      return []
  }
}
const flatten = (nodes: Inline[]): Inline[] =>
  nodes.flatMap((n) => (n.type === 'strong' || n.type === 'em' || n.type === 'link' ? [n, ...flatten(n.children)] : [n]))
const allInlines = blocks.flatMap((b) => flatten(inlines(b)))

describe('Business Research from First Principles', () => {
  it('has an introduction, eleven Parts in order, and the appendix', () => {
    const parts = sections.filter((s) => s.eyebrow?.startsWith('Part ')).map((s) => s.eyebrow)
    expect(parts).toEqual(['Part I', 'Part II', 'Part III', 'Part IV', 'Part V', 'Part VI', 'Part VII', 'Part VIII', 'Part IX', 'Part X', 'Part XI'])
    expect(sections[0].id).toBe('introduction')
    expect(sections.at(-1)?.id).toBe('appendix-sources-limitations-and-method')
  })

  it('has six worked cases numbered 1 to 6', () => {
    const cases = blocks
      .filter((b) => b.type === 'heading' && b.level === 3 && b.text.startsWith('Case '))
      .map((b) => (b.type === 'heading' ? b.text.match(/^Case (\d+)/)?.[1] : ''))
    expect(cases).toEqual(['1', '2', '3', '4', '5', '6'])
  })

  it('places all eight figures once, numbered in reading order', () => {
    const ids = blocks.filter((b) => b.type === 'visual').map((b) => (b.type === 'visual' ? b.id : ''))
    expect(ids.map((id) => BUSINESS_RESEARCH_FIGURE_NUMBERS[id])).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
  })

  it('only links to anchors that exist on the page', () => {
    const anchors = new Set<string>()
    for (const s of sections) {
      anchors.add(s.id)
      for (const b of s.blocks) if (b.type === 'heading') anchors.add(b.id)
    }
    const hrefs = allInlines.filter((n) => n.type === 'link').map((n) => (n.type === 'link' ? n.href : ''))
    expect(hrefs.length).toBeGreaterThan(40)
    for (const href of hrefs) expect(anchors, href).toContain(href.slice(1))
  })

  it('maps every cited book code to a bibliography row', () => {
    const appendix = sections.find((s) => s.id === 'appendix-sources-limitations-and-method')
    expect(appendix).toBeDefined()
    const cited = new Set(markdown.match(/\[B\d\d\]/g)?.map((c) => c.slice(1, -1)))
    const bibliography = appendix!.blocks.find(
      (b) => b.type === 'table' && b.rows.length === 45,
    ) as Extract<Block, { type: 'table' }> | undefined
    expect(bibliography).toBeDefined()
    const listed = new Set(bibliography!.rows.map((row) => row[0].map((n) => (n.type === 'text' ? n.value : '')).join('')))
    expect(cited.size).toBe(45)
    for (const code of cited) expect(listed, code).toContain(code)
  })

  it('keeps internal research paths and production notes out of the public text', () => {
    expect(markdown).not.toMatch(/manuscript\/|\.py\b|\.png\b|project brief|ledger\/|private\//i)
    expect(markdown).not.toMatch(/§/)
    expect(markdown).not.toMatch(/\bthis book\b/i)
  })

  it('uses stable heading anchors for the cross-referenced sections', () => {
    expect(slugify('Case 6 — Launch, delay, redesign, or abandon')).toBe('case-6-launch-delay-redesign-or-abandon')
    expect(markdown).toContain('(#part-x-case-6-launch-delay-redesign-or-abandon)')
  })

  it('is long-form', () => {
    expect(countWords(sections)).toBeGreaterThan(28000)
  })
})
