import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ComponentType, type LazyExoticComponent, type RefObject } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Seo } from '@/components/seo/seo'
import { SITE } from '@/content/site'
import { cn } from '@/lib/utils'
import { useActiveSection } from '@/hooks/use-active-section'
import { ArticleBlock } from '@/components/long-form/article-blocks'
import { countWords, parseArticle } from '@/content/articles/parse-article-markdown'
import { LoadingState, ErrorState } from '@/components/state/query-states'
import { LIBRARY, STATUS_LABEL, findResource, loadChapterMarkdown, loadVisuals, type LibraryResource } from '@/content/library/catalog'
import { NotFoundPage } from '@/pages/not-found-page'
import { useFigureLabelLayout } from '@/components/library/label-layout'

/**
 * One textbook chapter. Reuses the long-form article parser and block
 * renderer (same Markdown conventions, KaTeX, callouts, tables), with a
 * textbook frame: course breadcrumb, chapter eyebrow, section contents rail
 * and previous/next chapter navigation. The chapter text and the course's
 * figure module are fetched as separate chunks on demand.
 */

const visualCache = new Map<string, LazyExoticComponent<ComponentType<{ id: string }>>>()
function visualsFor(r: LibraryResource) {
  if (!visualCache.has(r.id)) {
    const loader = loadVisuals(r)
    visualCache.set(r.id, lazy(loader ?? (async () => ({ default: MissingVisual }))))
  }
  return visualCache.get(r.id)!
}

function MissingVisual({ id }: { id: string }) {
  return (
    <p role="note" className="my-8 border border-dashed border-line-strong p-4 text-sm text-ink-muted">
      Figure {id} is not available.
    </p>
  )
}

function ReadingProgress({ target }: { target: RefObject<HTMLElement | null> }) {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = target.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      setProgress(total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [target])
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5">
      <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${progress})` }} />
    </div>
  )
}

export function LibraryChapterPage() {
  const { course, chapter: chapterSlug } = useParams()
  const r = findResource(course)
  const idx = r?.chapters?.findIndex((c) => c.slug === chapterSlug) ?? -1
  const chapter = r && idx >= 0 ? r.chapters![idx] : undefined
  const [state, setState] = useState<{ key: string; md?: string; error?: boolean }>({ key: '' })
  const key = r && chapter ? `${r.id}/${chapter.slug}` : ''

  useEffect(() => {
    if (!r || !chapter) return
    let live = true
    const p = loadChapterMarkdown(r, chapter)
    if (!p) {
      setState({ key, error: true })
      return
    }
    p.then(
      (md) => live && setState({ key, md }),
      () => live && setState({ key, error: true }),
    )
    return () => {
      live = false
    }
  }, [r, chapter, key])

  if (!r || !chapter) return <NotFoundPage />
  if (state.key !== key) return <LoadingState label="Loading chapter" />
  if (state.error || state.md === undefined) return <ErrorState message="This chapter could not be loaded." />
  return <ChapterBody key={key} r={r} idx={idx} markdown={state.md} />
}

function ChapterBody({ r, idx, markdown }: { r: LibraryResource; idx: number; markdown: string }) {
  const chapters = r.chapters!
  const chapter = chapters[idx]
  const prev = idx > 0 ? chapters[idx - 1] : undefined
  const next = idx < chapters.length - 1 ? chapters[idx + 1] : undefined
  const articleRef = useRef<HTMLElement>(null)
  const [tocOpen, setTocOpen] = useState(false)
  useFigureLabelLayout(articleRef, markdown)
  const sections = useMemo(() => parseArticle(markdown), [markdown])
  const ids = useMemo(() => sections.map((s) => s.id), [sections])
  const active = useActiveSection(ids)
  const words = useMemo(() => countWords(sections), [sections])
  const minutes = Math.max(5, Math.round(words / 200 / 5) * 5)
  const Visuals = visualsFor(r)
  const volume = LIBRARY.volumes.find((v) => v.id === r.volumeId)
  const path = `/library/${r.slug}/${chapter.slug}`
  const number = String(chapter.n).padStart(2, '0')

  const toc = (onNavigate?: () => void) => (
    <ol className="space-y-2.5">
      {sections.map((s) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            onClick={onNavigate}
            aria-current={active === s.id ? 'location' : undefined}
            className={cn(
              'block border-l-2 py-0.5 pl-3 text-sm leading-snug transition-colors',
              active === s.id ? 'border-accent text-ink' : 'border-transparent text-ink-muted hover:text-ink',
            )}
          >
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  )

  const chapterList = (onNavigate?: () => void) => (
    <ol className="space-y-1.5">
      {chapters.map((c) => (
        <li key={c.n}>
          <Link
            to={`/library/${r.slug}/${c.slug}`}
            onClick={onNavigate}
            aria-current={c.n === chapter.n ? 'page' : undefined}
            className={cn('grid grid-cols-[1.75rem_1fr] gap-1 text-xs leading-snug', c.n === chapter.n ? 'text-ink' : 'text-ink-faint hover:text-ink')}
          >
            <span className="label-mono text-accent">{String(c.n).padStart(2, '0')}</span>
            <span>{c.title}</span>
          </Link>
        </li>
      ))}
    </ol>
  )
  const bookLink = (
    <Link to={`/library/${r.slug}`} className="label-mono inline-flex items-center gap-2 text-ink-faint hover:text-ink">
      <ArrowLeft className="size-3.5" aria-hidden="true" /> Book contents
    </Link>
  )

  return (
    <>
      <Seo
        title={`${chapter.title} — ${r.title}`}
        description={chapter.summary}
        path={path}
        ogType="article"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Chapter',
            name: chapter.title,
            position: chapter.n,
            isPartOf: { '@type': 'Book', name: r.title, url: `${SITE.url}/library/${r.slug}` },
            author: { '@type': 'Person', name: SITE.name },
            wordCount: words,
          },
        ]}
      />
      <ReadingProgress target={articleRef} />
      {/* min-w-48: a collapsed (1 px) viewport, as used by tools capturing tall figures, would otherwise wrap every word of a chapter one character per line (a ~270 000 px page that takes ~30 s per frame). */}
      <article ref={articleRef} className="container-editorial section-y-tight min-w-48 pt-14">
        <nav aria-label="Breadcrumb" className="label-mono mb-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-ink-faint">
          <Link to="/library" className="hover:text-ink">University Library</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/library/${r.slug}`} className="hover:text-ink">{r.title}</Link>
        </nav>
        <header className="max-w-3xl">
          <p className="label-mono text-accent">
            {volume ? `Volume ${volume.id}` : 'Laboratory'} · {r.id} · Chapter {number}
          </p>
          <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">{chapter.title}</h1>
          <p className="mt-5 font-serif text-xl leading-snug text-ink-muted sm:text-2xl">{chapter.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="label-mono text-ink-faint">By {SITE.name}</p>
            <p className="label-mono text-ink-faint">About {minutes} min read</p>
            {r.status !== 'available' ? <p className="label-mono text-accent">{STATUS_LABEL[r.status]}</p> : null}
          </div>
        </header>

        <details className="mt-10 rounded-sm border border-line lg:hidden" open={tocOpen} onToggle={(e) => setTocOpen((e.target as HTMLDetailsElement).open)}>
          <summary className="label-mono cursor-pointer px-4 py-3 text-ink">In this chapter · {sections.length} sections</summary>
          <nav aria-label="Chapter contents" className="border-t border-line px-3 py-4">
            {toc(() => setTocOpen(false))}
          </nav>
          <nav aria-label="Book chapters" className="border-t border-line px-4 py-4">
            <p className="mb-3">{bookLink}</p>
            {chapterList(() => setTocOpen(false))}
          </nav>
        </details>

        <div className="mt-12 grid gap-12 border-t border-line pt-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="Chapter contents" className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-6">
              <p className="label-mono mb-4 text-ink-faint">In this chapter</p>
              {toc()}
              <p className="label-mono mb-3 mt-8 text-ink-faint">Chapters</p>
              {chapterList()}
              <p className="mt-6">{bookLink}</p>
            </nav>
          </aside>

          <div className="long-form min-w-0 [overflow-wrap:anywhere]">
            <Suspense fallback={null}>
              {sections.map((s) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="long-form-section scroll-mt-24">
                  <h2 id={`${s.id}-title`} className="text-3xl leading-tight sm:text-4xl">
                    {s.eyebrow ? <span className="label-mono mb-3 block text-accent">{s.eyebrow}</span> : null}
                    {s.title}
                  </h2>
                  <div className={cn('mt-6', s.id === 'sources' && 'long-form-references')}>
                    {s.blocks.map((block, i) => (
                      <ArticleBlock key={i} block={block} renderVisual={(id) => <Visuals id={id} />} />
                    ))}
                  </div>
                </section>
              ))}
            </Suspense>

            <nav aria-label="Chapter navigation" className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
              {prev ? (
                <Link to={`/library/${r.slug}/${prev.slug}`} className="rounded-sm border border-line px-4 py-3 hover:bg-surface">
                  <span className="label-mono flex items-center gap-2 text-ink-faint">
                    <ArrowLeft className="size-3.5" aria-hidden="true" /> Previous · {String(prev.n).padStart(2, '0')}
                  </span>
                  <span className="mt-1 block font-serif text-lg leading-snug text-ink">{prev.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link to={`/library/${r.slug}/${next.slug}`} className="rounded-sm border border-line px-4 py-3 text-right hover:bg-surface">
                  <span className="label-mono flex items-center justify-end gap-2 text-ink-faint">
                    Next · {String(next.n).padStart(2, '0')} <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1 block font-serif text-lg leading-snug text-ink">{next.title}</span>
                </Link>
              ) : (
                <Link to={`/library/${r.slug}`} className="rounded-sm border border-line px-4 py-3 text-right hover:bg-surface">
                  <span className="label-mono text-ink-faint">Back to contents</span>
                  <span className="mt-1 block font-serif text-lg leading-snug text-ink">{r.title}</span>
                </Link>
              )}
            </nav>
          </div>
        </div>
      </article>
    </>
  )
}

export default LibraryChapterPage
