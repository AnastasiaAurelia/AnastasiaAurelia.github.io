import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { BookCover } from '@/components/books/book-cover'
import { COVER_DESIGNS } from '@/components/books/cover-designs'
import { LIBRARY } from '@/content/library/catalog'

const published = LIBRARY.resources.filter((r) => r.status === 'available')

describe('textbook covers', () => {
  it('gives every published textbook its own artwork and cloth colour', () => {
    const designs = published.map((r) => COVER_DESIGNS[r.id])
    expect(published.filter((r) => !COVER_DESIGNS[r.id])).toEqual([])
    expect(new Set(designs.map((d) => d.art.line.join(''))).size).toBe(published.length)
    expect(new Set(designs.map((d) => d.cloth)).size).toBe(published.length)
  })

  it.each(published.map((r) => [r.id, r] as const))('draws %s as decorative, finite SVG', (_, r) => {
    const { container } = render(<BookCover book={r} />)
    expect(container.firstElementChild?.getAttribute('aria-hidden')).toBe('true')
    expect(container.querySelector('svg')?.innerHTML).not.toMatch(/NaN|Infinity|undefined/)
    expect(container.textContent).toContain(r.title)
  })
})
