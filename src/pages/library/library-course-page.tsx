import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Seo } from '@/components/seo/seo'
import { SITE } from '@/content/site'
import { BookCover } from '@/components/books/book-cover'
import { LIBRARY, STATUS_LABEL, findResource } from '@/content/library/catalog'
import { NotFoundPage } from '@/pages/not-found-page'

export function LibraryCoursePage() {
  const { course } = useParams()
  const r = findResource(course)
  if (!r || !r.chapters?.length) return <NotFoundPage />
  const volume = LIBRARY.volumes.find((v) => v.id === r.volumeId)
  const path = `/library/${r.slug}`
  return (
    <>
      <Seo
        title={r.title}
        description={r.description ?? r.subtitle ?? r.title}
        path={path}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Book',
            name: r.title,
            alternativeHeadline: r.subtitle,
            author: { '@type': 'Person', name: SITE.name },
            numberOfPages: r.chapters.length,
            url: `${SITE.url}${path}`,
          },
        ]}
      />
      <div className="container-editorial section-y-tight pt-14">
        <div className="mb-8">
          <Link to="/library" className="label-mono inline-flex items-center gap-2 text-ink-faint transition-colors hover:text-ink">
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            University Library
          </Link>
        </div>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-12">
        <BookCover book={r} className="max-w-48 shrink-0 sm:max-w-56" />
        <header className="min-w-0 max-w-3xl">
          <p className="label-mono text-accent">
            {volume ? `Volume ${volume.id} · ${volume.name}` : 'Laboratory guide'} · {r.id}
          </p>
          <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">{r.title}</h1>
          {r.subtitle ? <p className="mt-5 font-serif text-2xl leading-snug text-ink-muted">{r.subtitle}</p> : null}
          <p className="label-mono mt-6 text-ink-faint">
            By {SITE.name} · Based on {[r.institution, r.courseCode].filter(Boolean).join(' ')}
            {r.status !== 'available' ? ` · ${STATUS_LABEL[r.status]}` : ''}
          </p>
          {r.description ? <p className="mt-6 text-lg leading-relaxed text-ink-muted">{r.description}</p> : null}
          <p className="label-mono mt-6 text-ink-faint">{r.chapters.length} chapters</p>
          <Link
            to={`/library/${r.slug}/${r.chapters[0].slug}`}
            className="mt-4 inline-block rounded-sm border border-accent bg-accent-soft px-5 py-3 text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Start reading
          </Link>
        </header>
        </div>

        <section aria-labelledby="contents-title" className="mt-12 max-w-3xl border-t border-line pt-10">
          <h2 id="contents-title" className="label-mono text-ink-faint">
            Contents · {r.chapters.length} chapters
          </h2>
          <ol className="mt-6 space-y-1">
            {r.chapters.map((c) => (
              <li key={c.n}>
                <Link
                  to={`/library/${r.slug}/${c.slug}`}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 rounded-sm px-2 py-3 hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <span className="label-mono pt-[0.3rem] text-accent">{String(c.n).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-serif text-xl leading-snug text-ink">{c.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{c.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {r.sources?.length ? (
          <section aria-labelledby="sources-title" className="mt-12 max-w-3xl border-t border-line pt-10">
            <h2 id="sources-title" className="label-mono text-ink-faint">Source course</h2>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-muted">
              {r.sources.map((s, i) => (
                <li key={i}>
                  {s.url ? (
                    <a href={s.url} className="underline decoration-accent/50 underline-offset-4 hover:decoration-accent">
                      {s.label}
                    </a>
                  ) : (
                    s.label
                  )}
                  {s.note ? ` — ${s.note}` : ''}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  )
}

export default LibraryCoursePage
