import katex from 'katex'
import 'katex/dist/katex.min.css'

export function MathBlock({ value }: { value: { latex: string; display?: boolean; databaseDefinition?: string } }) {
  const html = katex.renderToString(value.latex, { displayMode: value.display !== false, throwOnError: false, output: 'htmlAndMathml' })
  return <figure className="my-6 min-w-0 rounded-sm border border-line bg-surface p-4" aria-label={value.latex}>
    <div className="max-w-full overflow-x-auto overscroll-x-contain"><div className="min-w-max text-center" dangerouslySetInnerHTML={{ __html: html }} /></div>
    {value.databaseDefinition ? <figcaption className="mt-3 break-words border-t border-line pt-3 font-mono text-xs text-ink-muted [word-break:normal]">{value.databaseDefinition}</figcaption> : null}
  </figure>
}

/**
 * Inline math inside article prose. Same KaTeX call as MathBlock (escaped output, `trust` off, so
 * author text cannot inject HTML), inline mode, MathML alongside HTML for screen readers. Malformed
 * LaTeX is shown by KaTeX as its source in the error colour instead of throwing.
 */
export function InlineMath({ latex }: { latex: string }) {
  // \tag is only legal in display mode; an author's `$ ... \tag{n}$` inside a callout is a numbered equation, so
  // render it as one instead of showing a KaTeX parse error.
  const tagged = /\\tag\*?\{/.test(latex)
  const html = katex.renderToString(latex, { displayMode: tagged, throwOnError: false, output: 'htmlAndMathml', trust: false })
  // A long comma-separated data list has no KaTeX line-break opportunity (no relation/binary operator), so on a
  // narrow column it would widen the page; let it scroll inside its own box instead.
  // The same holds for a matrix followed by \qquad-separated facts ("R = [...], \qquad row sums ..."): the matrix is atomic.
  // Multi-line environments (aligned/cases/...) and tagged equations are likewise atomic blocks that can be wider than the column.
  const unbreakableList =
    (!/[=<>]/.test(latex) && (latex.match(/,/g) ?? []).length >= 5) ||
    // a tuple enumeration "(a,b)=(-,-), (-,+), (+,-), (+,+), …": at least four parenthesised tuples in a row
    (latex.match(/\)\s*,\s*\(/g) ?? []).length >= 3 ||
    (/\\begin\{[bpvBV]?matrix\}/.test(latex) && /\\qquad/.test(latex)) ||
    /\\begin\{(aligned|alignedat|align\*?|gathered|split|cases|array)\}/.test(latex) ||
    tagged
  return <span className={unbreakableList ? 'article-math-inline article-math-inline--list' : 'article-math-inline'} dangerouslySetInnerHTML={{ __html: html }} />
}
