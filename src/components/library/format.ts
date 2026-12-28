/** Pure number formatting shared by library figures and their unit tests. */

/** Shortest text with up to `digits` decimals: true minus sign, no trailing zeros, never "−0" or "NaN". */
export function fmtTrim(v: number, digits = 3): string {
  if (!Number.isFinite(v)) return '—'
  const r = Number(v.toFixed(digits))
  return String(Object.is(r, -0) ? 0 : r).replace('-', '−')
}
