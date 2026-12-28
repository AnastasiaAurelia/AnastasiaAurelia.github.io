import { Link } from 'react-router-dom'
import { Seo } from '@/components/seo/seo'
import { cn } from '@/lib/utils'
import { BookCover } from '@/components/books/book-cover'
import { LIBRARY, STATUS_LABEL, laboratories, resourcesInVolume, type LibraryResource } from '@/content/library/catalog'

/**
 * University Library landing page: a bookshelf of the completed textbooks (those
 * that passed every production gate), followed by the full course registry with
 * each course's real status.
 */

function ResourceRow({ r }: { r: LibraryResource }) {
  const linked = r.status === 'available'
  const body = (
    <>
      <span className="label-mono pt-[0.2rem] text-accent">{r.id}</span>
      <span className="min-w-0">
        <span className={cn('block font-serif text-lg leading-snug', linked ? 'text-ink' : 'text-ink-muted')}>{r.title}</span>
        <span className="mt-1 block text-sm text-ink-faint">
          {[r.institution, r.courseCode].filter(Boolean).join(' · ')}
          {r.chapters ? ` · ${r.chapters.length} chapters` : ''}
        </span>
      </span>
      <span
        className={cn(
          'label-mono justify-self-start whitespace-nowrap rounded-sm border px-2 py-0.5 @min-[34rem]:justify-self-end',
          r.status === 'available' ? 'border-accent/60 text-accent' : 'border-line-strong text-ink-faint',
        )}
      >
        {STATUS_LABEL[r.status]}
      </span>
    </>
  )
  const cls = 'grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-3 gap-y-2 py-4 @min-[34rem]:grid-cols-[3.25rem_minmax(0,1fr)_auto]'
  return (
    <li className="@container border-t border-line first:border-t-0">
      {linked ? (
        <Link to={`/library/${r.slug}`} className={cn(cls, 'group hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent')}>
          {body}
        </Link>
      ) : (
        <div className={cls} title={r.statusNote}>
          {body}
        </div>
      )}
    </li>
  )
}

export function LibraryIndexPage() {
  const books = LIBRARY.resources.filter((r) => r.status === 'available' && r.chapters?.length)
  const labs = laboratories()
  return (
    <>
      <Seo
        title="University Library"
        description="Original interactive textbooks by Anastasia Aurelia, built from open university courses in mathematics, optimization and engineering."
        path="/library"
      />
      <div className="container-editorial section-y-tight pt-14">
        <header className="max-w-3xl">
          <p className="label-mono text-accent">University Library</p>
          <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">The bookshelf</h1>
          <p className="mt-5 font-serif text-xl leading-snug text-ink-muted sm:text-2xl">
            Interactive textbooks written for a curious beginner and carried all the way to university rigour — each one
            built from an open university course, with original figures, worked examples and experiments you can run.
          </p>
          <p className="label-mono mt-6 text-ink-faint">{books.length} textbooks · by Anastasia Aurelia</p>
        </header>

        <ul aria-label="Textbooks" className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {books.map((r) => (
            <li key={r.id}>
              <Link to={`/library/${r.slug}`} className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                <BookCover book={r} className="transition-transform duration-200 group-hover:-translate-y-1 motion-reduce:transform-none" />
                <span className="mt-4 block font-serif text-lg leading-snug text-ink group-hover:underline">{r.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{LIBRARY.volumes.find((v) => v.id === r.volumeId)?.name}</span>
                <span className="label-mono mt-1 block text-ink-faint">
                  {r.chapters!.length} chapters · {r.courseCode}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <details className="mt-16 border-t border-line pt-8">
          <summary className="label-mono cursor-pointer text-ink focus-visible:outline-2 focus-visible:outline-accent">
            Full course registry · {LIBRARY.resources.length} courses and laboratory guides
          </summary>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Courses without a finished textbook are listed with their status and have nothing to read yet.
          </p>
          <div className="mt-8 space-y-12">
            {LIBRARY.volumes.map((v) => (
              <section key={v.id} id={`volume-${v.id}`} aria-labelledby={`volume-${v.id}-title`} className="scroll-mt-24">
                <h2 id={`volume-${v.id}-title`} className="text-2xl leading-tight">
                  <span className="label-mono mb-2 block text-accent">Volume {v.id}</span>
                  {v.name}
                </h2>
                <ul className="mt-4 border-y border-line">
                  {resourcesInVolume(v.id).map((r) => (
                    <ResourceRow key={r.id} r={r} />
                  ))}
                </ul>
              </section>
            ))}
            <section id="laboratories" aria-labelledby="laboratories-title" className="scroll-mt-24">
              <h2 id="laboratories-title" className="text-2xl leading-tight">
                <span className="label-mono mb-2 block text-accent">Practical collection</span>
                Engineering laboratory guides
              </h2>
              <ul className="mt-4 border-y border-line">
                {labs.map((r) => (
                  <ResourceRow key={r.id} r={r} />
                ))}
              </ul>
            </section>
          </div>
        </details>
        <p className="mt-14 max-w-3xl text-sm leading-relaxed text-ink-faint">
          Source courses belong to their institutions and are cited in every textbook. The textbooks themselves — prose,
          figures, examples and simulations — are original work, not endorsed by those institutions. “Source
          unavailable” means the official course materials could not be obtained; no textbook is written without them.
        </p>
      </div>
    </>
  )
}

export default LibraryIndexPage
