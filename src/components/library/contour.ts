/** Marching-squares level curves of a scalar field, shared by library figures (unit-tested in kit-3d-contour.test.ts). */

export type P2 = [number, number]
export type Seg2 = [P2, P2]

/**
 * Segments of the level curve f(x, y) = level over the box x × y, sampled on an nx × ny grid of cells
 * (linear interpolation along cell edges; ambiguous saddle cells are resolved by the cell-centre value).
 * Non-finite samples make their cells empty.
 */
export function contourSegments(f: (x: number, y: number) => number, x: [number, number], y: [number, number], nx: number, ny: number, level: number): Seg2[] {
  const xs = Array.from({ length: nx + 1 }, (_, i) => x[0] + ((x[1] - x[0]) * i) / nx)
  const ys = Array.from({ length: ny + 1 }, (_, j) => y[0] + ((y[1] - y[0]) * j) / ny)
  const z: number[][] = xs.map((xv) => ys.map((yv) => f(xv, yv) - level))
  const out: Seg2[] = []
  const lerp = (a: P2, b: P2, za: number, zb: number): P2 => {
    const t = za / (za - zb)
    return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
  }
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      const z00 = z[i][j]
      const z10 = z[i + 1][j]
      const z11 = z[i + 1][j + 1]
      const z01 = z[i][j + 1]
      if (![z00, z10, z11, z01].every(Number.isFinite)) continue
      const p00: P2 = [xs[i], ys[j]]
      const p10: P2 = [xs[i + 1], ys[j]]
      const p11: P2 = [xs[i + 1], ys[j + 1]]
      const p01: P2 = [xs[i], ys[j + 1]]
      const code = (z00 > 0 ? 1 : 0) | (z10 > 0 ? 2 : 0) | (z11 > 0 ? 4 : 0) | (z01 > 0 ? 8 : 0)
      if (code === 0 || code === 15) continue
      const bottom = () => lerp(p00, p10, z00, z10)
      const right = () => lerp(p10, p11, z10, z11)
      const top = () => lerp(p01, p11, z01, z11)
      const left = () => lerp(p00, p01, z00, z01)
      switch (code) {
        case 1: case 14: out.push([left(), bottom()]); break
        case 2: case 13: out.push([bottom(), right()]); break
        case 3: case 12: out.push([left(), right()]); break
        case 4: case 11: out.push([right(), top()]); break
        case 6: case 9: out.push([bottom(), top()]); break
        case 7: case 8: out.push([left(), top()]); break
        default: {
          // 5 and 10: two diagonal corners are on one side; the centre value decides the connection.
          const centre = (z00 + z10 + z11 + z01) / 4 > 0
          // Code 5: corners 00 and 11 positive; code 10: corners 10 and 01 positive.
          const cutOffNegatives = code === 5 ? [[left, top], [bottom, right]] : [[left, bottom], [right, top]]
          const cutOffPositives = code === 5 ? [[left, bottom], [right, top]] : [[left, top], [bottom, right]]
          for (const [u, v] of centre ? cutOffNegatives : cutOffPositives) out.push([u(), v()])
        }
      }
    }
  }
  return out
}

/** SVG-style path data "M…L…" for segments, mapped through `map`. */
export function segmentsPath(segs: Seg2[], map: (p: P2) => P2): string {
  return segs
    .map(([a, b]) => {
      const [ax, ay] = map(a)
      const [bx, by] = map(b)
      return `M${ax.toFixed(2)},${ay.toFixed(2)}L${bx.toFixed(2)},${by.toFixed(2)}`
    })
    .join('')
}

/** Point where the ray from `origin` at `angleDeg` first meets the segments (nearest hit), or null. */
export function rayHit(segs: Seg2[], origin: P2, angleDeg: number): P2 | null {
  const d: P2 = [Math.cos((angleDeg * Math.PI) / 180), Math.sin((angleDeg * Math.PI) / 180)]
  let best: { t: number; p: P2 } | null = null
  for (const [a, b] of segs) {
    const e: P2 = [b[0] - a[0], b[1] - a[1]]
    const den = d[0] * e[1] - d[1] * e[0]
    if (Math.abs(den) < 1e-14) continue
    const w: P2 = [a[0] - origin[0], a[1] - origin[1]]
    const t = (w[0] * e[1] - w[1] * e[0]) / den
    const u = (w[0] * d[1] - w[1] * d[0]) / den
    if (t > 1e-9 && u >= 0 && u <= 1 && (!best || t < best.t)) best = { t, p: [origin[0] + t * d[0], origin[1] + t * d[1]] }
  }
  return best ? best.p : null
}
