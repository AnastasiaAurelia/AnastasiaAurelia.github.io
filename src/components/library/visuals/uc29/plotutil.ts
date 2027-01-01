import { niceTicks } from '@/components/long-form/chart-kit'
import type { AxisTick } from './axes'
import { sig } from './fmt'

/** Helpers for logarithmic and unit-scaled axes shared by the UC29 chapter 10–12 figures. */

const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }

/** 10ⁿ with Unicode superscripts (n integer, true minus). */
export const pow10Label = (n: number): string => `10${String(n).split('').map((c) => SUP[c] ?? c).join('')}`

/** Decade ticks 10ⁿ for every integer n in [lo, hi] (axis coordinate = log10). */
export function decadeTicks(lo: number, hi: number, label: (n: number) => string = pow10Label): AxisTick[] {
  const out: AxisTick[] = []
  for (let n = Math.ceil(lo - 1e-9); n <= hi + 1e-9; n++) out.push({ v: n, label: label(n) })
  return out
}

/** Minor grid positions log10(m·10ⁿ) for m = 2…9 inside [lo, hi]. */
export function minorDecades(lo: number, hi: number): number[] {
  const out: number[] = []
  for (let n = Math.floor(lo) - 1; n <= Math.ceil(hi); n++)
    for (let m = 2; m <= 9; m++) {
      const v = n + Math.log10(m)
      if (v > lo + 1e-9 && v < hi - 1e-9) out.push(v)
    }
  return out
}

/** Linear ticks at nice values, labelled with `fmt`. */
export function linTicks(lo: number, hi: number, target = 5, fmt: (v: number) => string = (v) => String(v).replace('-', '−')): AxisTick[] {
  return niceTicks(lo, hi, target).map((v) => ({ v, label: v === 0 ? '0' : fmt(v) }))
}

/** Spacing between nice ticks (for the viz-kit Plane `tickStep`). */
export function niceStep(lo: number, hi: number, target = 5): number {
  const t = niceTicks(lo, hi, target)
  return t.length > 1 ? t[1] - t[0] : 1
}

export interface TimeScale {
  /** Multiply seconds by `k` to get the displayed unit. */
  k: number
  unit: string
}

/** Pick μs, ms or s for a time window of `tmax` seconds. */
export function timeScale(tmax: number): TimeScale {
  if (tmax <= 2e-3) return { k: 1e6, unit: 'μs' }
  if (tmax <= 2) return { k: 1e3, unit: 'ms' }
  return { k: 1, unit: 's' }
}

/** Fixed decimals with a true minus; "—" for non-finite values; never "−0.00". */
export function fix(v: number, d: number): string {
  if (!Number.isFinite(v)) return '—'
  const s = v.toFixed(d)
  return (Number(s) === 0 ? s.replace('-', '') : s).replace('-', '−')
}

/** Multiples of π/2 as axis ticks over [0, k·π/2]: 0, π/2, π, 3π/2, 2π, … */
export function piTicks(halves: number): AxisTick[] {
  return Array.from({ length: halves + 1 }, (_, k) => ({
    v: (k * Math.PI) / 2,
    label: k === 0 ? '0' : k === 2 ? 'π' : k % 2 === 0 ? `${k / 2}π` : k === 1 ? 'π/2' : `${k}π/2`,
  }))
}

/** Decimal-to-text for a frequency in rad/s with 5 significant figures and a thin-space thousands separator. */
export const grouped = (v: number, digits = 5): string => {
  const s = sig(v, digits)
  const [int, frac] = s.split('.')
  const g = int.replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009')
  return frac ? `${g}.${frac}` : g
}
