/** Formatting helpers for the UC29 chapter 4–6 figures. */

/** `n` significant figures with a true minus sign and trailing zeros kept (1.050); "—" for non-finite values. */
export function sig(v: number, n = 4): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return (0).toFixed(Math.max(0, n - 1))
  const r = Number(v.toPrecision(n))
  const mag = Math.floor(Math.log10(Math.abs(r)))
  const digits = Math.max(0, n - 1 - mag)
  return (digits === 0 ? Math.round(r).toString() : r.toFixed(Math.min(digits, 20))).replace('-', '−')
}
