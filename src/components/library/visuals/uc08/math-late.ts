/** Pure helpers for UC08 chapters 19–21 plots: a staircase through points and an auto-scaled tick list. */
import type { Vec2 } from '@/components/library/viz-kit'

/** Horizontal-then-vertical staircase through the points (no extension past the last point). */
export function stepPath(pts: Vec2[]): Vec2[] {
  const out: Vec2[] = []
  pts.forEach((p, i) => {
    if (i > 0) out.push([p[0], pts[i - 1][1]])
    out.push(p)
  })
  return out
}

/** Digits needed to print multiples of `step`. */
const stepDigits = (step: number) => {
  const s = String(Number(step.toPrecision(6)))
  return s.includes('.') ? s.split('.')[1].length : 0
}

/** About `count` round tick values covering [lo, hi] (labels with a true minus and just enough decimals). */
export function niceTickList(lo: number, hi: number, count = 4): { v: number; label: string }[] {
  const span = Math.max(hi - lo, 1e-12)
  const raw = span / count
  const mag = Math.pow(10, Math.floor(Math.log10(raw)))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? mag * 10
  const digits = stepDigits(step)
  const out: { v: number; label: string }[] = []
  for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + 1e-9; v += step) {
    const r = Number(v.toFixed(10))
    out.push({ v: r, label: (Math.abs(r) < 1e-12 ? 0 : r).toFixed(digits).replace('-', '−') })
  }
  return out
}
