import { describe, expect, it } from 'vitest'
import { LIBRARY, chapterKey } from '@/content/library/catalog'
import { parseArticle } from '@/content/articles/parse-article-markdown'

// Eager copies of the same globs the pages load lazily.
const chapters = import.meta.glob('/src/content/library/*/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const visualIds = import.meta.glob('/src/components/library/visuals/*-ids.ts', { import: 'VISUAL_IDS', eager: true }) as Record<string, readonly string[]>

describe('University Library catalog', () => {
  it('lists all 72 registered resources (71 curriculum + UC64) across 15 volumes', () => {
    expect(LIBRARY.resources).toHaveLength(72)
    expect(LIBRARY.volumes).toHaveLength(15)
    expect(new Set(LIBRARY.resources.map((r) => r.slug)).size).toBe(72)
  })

  it('links only resources whose chapters all exist', () => {
    for (const r of LIBRARY.resources) {
      const linked = r.status === 'available' || r.status === 'in_production'
      if (!linked) {
        expect(r.chapters ?? []).toHaveLength(0)
        continue
      }
      expect(r.chapters?.length).toBeGreaterThan(0)
      for (const c of r.chapters!) expect(chapters[chapterKey(r, c)], `${r.id} ch${c.n}`).toBeTypeOf('string')
    }
  })

  it('never lists a blocked resource as available', () => {
    for (const r of LIBRARY.resources) {
      if (r.status === 'source_blocked' || r.status === 'source_insufficient') expect(r.chapters).toBeUndefined()
    }
  })
})

// Integration of one textbook runs with LIBRARY_COURSE=<id> so another textbook's in-progress figures
// cannot fail it; the catalog-consistency tests above always cover the whole library.
const onlyCourse = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env.LIBRARY_COURSE

describe('University Library chapters', () => {
  it('ships exactly the chapters the catalog lists', () => {
    const listed = LIBRARY.resources.reduce((n, r) => n + (r.chapters?.length ?? 0), 0)
    expect(Object.keys(chapters)).toHaveLength(listed)
  })
  for (const [path, md] of Object.entries(chapters)) {
    const course = path.split('/')[4]
    if (onlyCourse && course !== onlyCourse) continue
    it(`${path} parses cleanly and every figure is registered`, () => {
      const sections = parseArticle(md)
      expect(sections.length).toBeGreaterThan(1)
      const ids = visualIds[`/src/components/library/visuals/${course}-ids.ts`] ?? []
      const text = JSON.stringify(sections)
      expect(text.includes('$$')).toBe(false)
      for (const s of sections) {
        for (const b of s.blocks) {
          if (b.type === 'visual') expect(ids, `${course}: ${b.id}`).toContain(b.id)
        }
      }
    })
  }
})
