import { cn } from '@/lib/utils'
import type { LibraryResource } from '@/content/library/catalog'

/**
 * A textbook cover drawn with CSS and SVG only: one cloth colour and one mathematical motif per book.
 * The colours are deep enough for the light lettering in both themes. Decorative — the surrounding page
 * carries the same information as text.
 */

type Point = [number, number]
const path = (pts: Point[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
const curve = (f: (t: number) => Point, n = 160) => path(Array.from({ length: n + 1 }, (_, i) => f(i / n)))

const MOTIFS: Record<string, string[]> = {
  // vectors spanning a parallelogram
  grid: ['M10 70L70 55L90 15L30 30Z', 'M10 70L70 55', 'M10 70L30 30', 'M10 70L90 15', 'M10 5V75H95'],
  // a bell curve
  bell: [curve((t) => [5 + 90 * t, 70 - 55 * Math.exp(-(((t - 0.5) / 0.17) ** 2))]), 'M5 70H95', 'M50 70V15'],
  // data around a fitted line
  fit: ['M8 68L92 12', ...[[18, 56], [28, 62], [36, 44], [48, 47], [58, 27], [70, 34], [82, 14]].map(([x, y]) => `M${x - 2} ${y}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`)],
  // contour lines
  contour: [34, 25, 16, 7].map((r) => curve((t) => [50 + r * 1.35 * Math.cos(2 * Math.PI * t), 40 + r * Math.sin(2 * Math.PI * t) + 0.12 * r * Math.cos(4 * Math.PI * t)])),
  // a phase-plane spiral
  spiral: [curve((t) => [50 + 40 * Math.exp(-2.2 * t) * Math.cos(6 * Math.PI * t), 40 + 34 * Math.exp(-2.2 * t) * Math.sin(6 * Math.PI * t)], 300), 'M5 40H95', 'M50 4V76'],
  // functions converging to a limit
  limit: [0.9, 0.5, 0.25].map((a) => curve((t) => [5 + 90 * t, 40 + 34 * a * Math.sin(5 * Math.PI * t)])).concat('M5 40H95'),
  // a feasible region and its objective line
  polytope: ['M18 66L14 36L38 14L72 20L84 52L62 68Z', 'M50 4L98 44', 'M38 4L98 54'],
  // iterates descending a convex bowl
  descent: [curve((t) => [8 + 84 * t, 12 + 58 * (1 - (2 * t - 1) ** 2)]), 'M14 25L78 46L32 62L58 68L50 70'],
  // a decision tree
  tree: ['M8 40L38 20L68 10', 'M38 20L68 30', 'M8 40L38 60L68 50', 'M38 60L68 70'],
}

const DESIGNS: Record<string, { cloth: string; motif: keyof typeof MOTIFS }> = {
  UC01: { cloth: '#1f3a5f', motif: 'grid' },
  UC02: { cloth: '#5a2a3c', motif: 'bell' },
  UC03: { cloth: '#1f4d45', motif: 'fit' },
  UC04: { cloth: '#6b3a1e', motif: 'contour' },
  UC05: { cloth: '#3b2f63', motif: 'spiral' },
  UC06: { cloth: '#2f3b45', motif: 'limit' },
  UC07: { cloth: '#4a4a1f', motif: 'polytope' },
  UC08: { cloth: '#6a2323', motif: 'descent' },
  UC09: { cloth: '#14495a', motif: 'tree' },
}

export function BookCover({ book, className }: { book: LibraryResource; className?: string }) {
  const design = DESIGNS[book.id] ?? { cloth: '#33302b', motif: 'contour' as const }
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: design.cloth }}
      className={cn('@container relative aspect-[2/3] w-full overflow-hidden rounded-r-md rounded-l-sm shadow-md', className)}
    >
      <div className="absolute inset-y-0 left-0 w-[6%] border-r border-white/20 bg-black/25" />
      <div className="absolute inset-y-0 right-0 left-[6%] flex flex-col justify-between p-[8cqw] text-[#f6f1e7]">
        <p className="font-mono text-[6cqw] tracking-widest uppercase opacity-80">{book.courseCode}</p>
        <p className="font-serif text-[11cqw] leading-tight [overflow-wrap:anywhere] hyphens-auto">{book.title}</p>
        <svg viewBox="0 0 100 80" className="w-full opacity-75" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {MOTIFS[design.motif].map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      </div>
    </div>
  )
}
