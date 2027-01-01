import { COVER_DESIGNS, FALLBACK_DESIGN } from '@/components/books/cover-designs'
import { cn } from '@/lib/utils'
import type { LibraryResource } from '@/content/library/catalog'

/**
 * A textbook cover drawn with CSS and SVG only: one cloth colour and one subject drawing per book (cover-designs.ts).
 * The colours are deep enough for the light lettering in both themes. Decorative — the surrounding page
 * carries the same information as text.
 */

export function BookCover({ book, className }: { book: LibraryResource; className?: string }) {
  const { cloth, art } = COVER_DESIGNS[book.id] ?? FALLBACK_DESIGN
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: cloth }}
      className={cn('@container relative aspect-[2/3] w-full overflow-hidden rounded-r-md rounded-l-sm shadow-md', className)}
    >
      <div className="absolute inset-y-0 left-0 w-[6%] border-r border-white/20 bg-black/25" />
      <div className="absolute inset-y-0 right-0 left-[6%] flex flex-col justify-between p-[8cqw] text-[#f6f1e7]">
        <p className="font-mono text-[6cqw] tracking-widest uppercase opacity-80">{book.courseCode}</p>
        <p className="font-serif text-[11cqw] leading-tight [overflow-wrap:anywhere] hyphens-auto">{book.title}</p>
        <svg
          viewBox="0 0 100 80"
          preserveAspectRatio="xMidYMax meet"
          className="min-h-0 w-full flex-1 pt-[4cqw] opacity-80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={art.faint?.join('')} opacity="0.45" />
          <path d={art.line.join('')} />
          <path d={art.solid?.join('')} fill="currentColor" stroke="none" />
        </svg>
      </div>
    </div>
  )
}
