/** Pure planar geometry shared by library figures (unit-tested through the course math tests). */

export type V2 = [number, number]

/** Clip the infinite line p + t·d to an axis-aligned box; returns two end points or null. */
export function clipLine(p: V2, d: V2, x: [number, number], y: [number, number]): [V2, V2] | null {
  let t0 = -Infinity
  let t1 = Infinity
  const edges: [number, number][] = [
    [-d[0], p[0] - x[0]],
    [d[0], x[1] - p[0]],
    [-d[1], p[1] - y[0]],
    [d[1], y[1] - p[1]],
  ]
  for (const [pk, qk] of edges) {
    if (Math.abs(pk) < 1e-15) {
      if (qk < 0) return null
    } else {
      const r = qk / pk
      if (pk < 0) t0 = Math.max(t0, r)
      else t1 = Math.min(t1, r)
    }
  }
  if (!(t0 <= t1) || !Number.isFinite(t0) || !Number.isFinite(t1)) return null
  return [
    [p[0] + t0 * d[0], p[1] + t0 * d[1]],
    [p[0] + t1 * d[0], p[1] + t1 * d[1]],
  ]
}

