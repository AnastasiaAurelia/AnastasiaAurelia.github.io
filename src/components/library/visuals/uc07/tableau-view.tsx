import { cn } from '@/lib/utils'
import { frText } from '../uc04/fraction'
import { tint } from './tint'
import { rhsCol, type RatioTest, type Tableau } from './math-ch03'

/**
 * Exact-fraction simplex tableau as an accessible HTML table: row 0 is the z-row (−z), then one row per basic
 * variable; the entering column is tinted (series c3), tied/leaving rows are marked, the pivot element is boxed and
 * a ratio column lists RHS / entry for the candidate rows. With `onPickColumn` the column headers become buttons
 * (manual entering rule).
 */
export function TableauView({
  t,
  enter,
  ratio,
  onPickColumn,
  label,
}: {
  t: Tableau
  enter: number | null
  ratio: RatioTest | null
  onPickColumn?: (j: number) => void
  label: string
}) {
  const R = rhsCol(t)
  const leaving = ratio?.leaving?.row ?? null
  const ratioOf = (row: number) => ratio?.rows.find((r) => r.row === row)
  const cellCls = 'px-2 py-1 text-right font-mono text-[13px] tabular-nums'
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[26rem] border-collapse" aria-label={label}>
        <thead>
          <tr className="text-ink-muted">
            <th scope="col" className="px-2 py-1 text-left font-normal"><span className="label-mono">basis</span></th>
            {t.names.map((n, j) => (
              <th key={n} scope="col" className={cn(cellCls, 'font-semibold text-ink')} style={enter === j ? tint('lib-c3', 35) : undefined}>
                {onPickColumn ? (
                  <button type="button" aria-label={`Choose ${n} as the entering variable`} onClick={() => onPickColumn(j)} className="rounded-sm px-1 underline decoration-dotted underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                    {n}
                  </button>
                ) : (
                  n
                )}
              </th>
            ))}
            <th scope="col" className={cn(cellCls, 'border-l-2 border-ink font-semibold text-ink')}>RHS</th>
            <th scope="col" className="px-2 py-1 text-left"><span className="label-mono font-normal">ratio</span></th>
          </tr>
        </thead>
        <tbody>
          {t.T.map((row, i) => {
            const r = i === 0 ? undefined : ratioOf(i)
            const tied = !!r && !!ratio && ratio.tied.length > 1 && ratio.tied.some((x) => x.row === i)
            return (
              <tr key={i} className={i === 0 ? 'border-b-2 border-ink' : 'border-b border-line'}>
                <th scope="row" className="px-2 py-1 text-left font-mono text-[13px] font-semibold text-ink">{i === 0 ? '−z' : t.names[t.basis[i - 1]]}</th>
                {row.slice(0, R).map((v, j) => {
                  const boxed = enter === j && leaving === i
                  return (
                    <td key={j} className={cellCls} style={{ ...(enter === j ? tint('lib-c3', 25) : {}), ...(boxed ? { boxShadow: 'inset 0 0 0 2px var(--color-ink)' } : {}) }} aria-label={boxed ? `${frText(v)}, pivot element` : undefined}>
                      {frText(v)}
                    </td>
                  )
                })}
                <td className={cn(cellCls, 'border-l-2 border-ink')}>{frText(row[R])}</td>
                <td className="px-2 py-1 text-left font-mono text-[12px] text-ink-muted">
                  {r ? (
                    <>
                      {frText(r.ratio)}
                      {tied ? ' (tie)' : ''}
                      {leaving === i ? ' ← leaves' : ''}
                    </>
                  ) : null}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
