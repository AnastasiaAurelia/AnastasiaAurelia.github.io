import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { afterEach, describe, expect, it } from 'vitest'
import { LIBRARY } from '@/content/library/catalog'
import LibraryIndexPage from '../library-index-page'
import LibraryCoursePage from '../library-course-page'

afterEach(cleanup)

const books = LIBRARY.resources.filter((r) => r.status === 'available')
const at = (url: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[url]}>
        <Routes>
          <Route path="/library" element={<LibraryIndexPage />} />
          <Route path="/library/:course" element={<LibraryCoursePage />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  )

describe('library bookshelf', () => {
  it('shelves exactly the completed textbooks', () => {
    at('/library')
    const links = within(screen.getByRole('list', { name: 'Textbooks' })).getAllByRole('link')
    expect(links.map((a) => a.getAttribute('href'))).toEqual(books.map((r) => `/library/${r.slug}`))
  })

  it('links no unfinished course anywhere on the page', () => {
    const { container } = at('/library')
    const allowed = new Set(books.map((r) => `/library/${r.slug}`))
    for (const a of container.querySelectorAll('a[href^="/library/"]')) expect(allowed.has(a.getAttribute('href')!)).toBe(true)
  })

  it('starts each book at chapter 1 and lists its chapters in order', () => {
    for (const r of books) {
      at(`/library/${r.slug}`)
      const chapters = r.chapters!.map((c) => `/library/${r.slug}/${c.slug}`)
      expect(screen.getByRole('link', { name: 'Start reading' }).getAttribute('href')).toBe(chapters[0])
      const list = screen.getByRole('region', { name: /Contents/ })
      expect(within(list).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(chapters)
      expect(r.chapters!.map((c) => c.n)).toEqual(r.chapters!.map((_, i) => i + 1))
      cleanup()
    }
  })
})
