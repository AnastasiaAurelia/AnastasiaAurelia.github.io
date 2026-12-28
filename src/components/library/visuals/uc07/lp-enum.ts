/**
 * Exact-enough vertex enumeration for tiny linear programs, shared by UC07 chapters 4 and 6.
 *
 * Every constraint is written a · x ≤ b (non-negativity as −x ≤ 0). A vertex is the unique intersection of
 * n linearly independent constraint planes that satisfies all constraints within TOL. The polytope must be
 * bounded (both users add an upper bound on every variable, directly or through a resource row).
 */

export const TOL = 1e-9

export type Vec2 = [number, number]
export type Vec3 = [number, number, number]

export interface Con2 {
  name: string
  a: Vec2
  b: number
}

/** All feasible vertices of {x : a·x ≤ b} in the plane, de-duplicated within TOL. */
export function vertices2(cons: Con2[]): Vec2[] {
  const out: Vec2[] = []
  for (let i = 0; i < cons.length; i++) {
    for (let j = i + 1; j < cons.length; j++) {
      const [a1, a2] = [cons[i].a, cons[j].a]
      const det = a1[0] * a2[1] - a1[1] * a2[0]
      if (Math.abs(det) < 1e-12) continue
      const x = (cons[i].b * a2[1] - a1[1] * cons[j].b) / det
      const y = (a1[0] * cons[j].b - cons[i].b * a2[0]) / det
      if (!cons.every((c) => c.a[0] * x + c.a[1] * y <= c.b + TOL)) continue
      if (out.some((p) => Math.abs(p[0] - x) < TOL && Math.abs(p[1] - y) < TOL)) continue
      out.push([x, y])
    }
  }
  return out
}

function det3(m: number[][]): number {
  return (
    m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
    m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
    m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
  )
}

/** All feasible vertices of {x ∈ R³ : A x ≤ b}, de-duplicated within TOL (Cramer's rule on every triple of planes). */
export function vertices3(A: number[][], b: number[]): Vec3[] {
  const out: Vec3[] = []
  const n = A.length
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      for (let k = j + 1; k < n; k++) {
        const M = [A[i], A[j], A[k]]
        const D = det3(M)
        if (Math.abs(D) < 1e-12) continue
        const rhs = [b[i], b[j], b[k]]
        const x: number[] = [0, 1, 2].map((col) => det3(M.map((row, r) => row.map((v, c) => (c === col ? rhs[r] : v)))) / D)
        if (!A.every((row, r) => row[0] * x[0] + row[1] * x[1] + row[2] * x[2] <= b[r] + TOL)) continue
        if (out.some((p) => Math.abs(p[0] - x[0]) < TOL && Math.abs(p[1] - x[1]) < TOL && Math.abs(p[2] - x[2]) < TOL)) continue
        out.push([x[0], x[1], x[2]])
      }
    }
  }
  return out
}

export type Lp3Result =
  | { kind: 'infeasible' }
  | { kind: 'optimal'; x: Vec3; z: number; /** every distinct optimal vertex (more than one = alternative optima) */ optima: Vec3[]; alternatives: boolean }

/** maximise c·x over {A x ≤ b}; ties are broken by the largest x1, then x2, then x3 (deterministic). */
export function solveLp3(c: Vec3, A: number[][], b: number[]): Lp3Result {
  const vs = vertices3(A, b)
  if (vs.length === 0) return { kind: 'infeasible' }
  const val = (v: Vec3) => c[0] * v[0] + c[1] * v[1] + c[2] * v[2]
  const zmax = Math.max(...vs.map(val))
  const optima = vs
    .filter((v) => val(v) >= zmax - TOL)
    .sort((p, q) => q[0] - p[0] || q[1] - p[1] || q[2] - p[2])
  return { kind: 'optimal', x: optima[0], z: zmax, optima, alternatives: optima.length > 1 }
}
