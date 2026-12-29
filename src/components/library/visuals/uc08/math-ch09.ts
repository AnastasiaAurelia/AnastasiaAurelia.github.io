/**
 * UC08 chapter 9 maths (pure, unit-tested against verification/ch09_verify.py): the subdifferential of |x| and its
 * inverse (f9-1), the relations of f9-2, soft thresholding as a resolvent (f9-3), the gradient-step Lipschitz
 * constant (f9-4), the damped rotation of i9-1, the gradient / proximal-point comparison of i9-2 and the proximal
 * gradient run of f9-5.
 */

export type V2 = [number, number]

/* ───────────────────────── f9-1 / f9-3: ∂|x|, its inverse, resolvent ───────────────────────── */

/** Pieces of gr ∂|x| on [−3, 3]² as polylines (the vertical riser at 0 is a solid segment). */
export const SUBDIFF_PIECES: V2[][] = [
  [[-3, -1], [0, -1]],
  [[0, -1], [0, 1]],
  [[0, 1], [3, 1]],
]
/** Pieces of the graph of (∂|x|)⁻¹ in (g, x) coordinates: the coordinates of every pair swapped. */
export const SUBDIFF_INV_PIECES: V2[][] = SUBDIFF_PIECES.map((p) => p.map(([x, y]): V2 => [y, x]))

export const swapPairs = (pts: V2[]): V2[] => pts.map(([a, b]): V2 => [b, a])

/** Soft thresholding S_λ(x) = sign(x) max(|x| − λ, 0): the resolvent (I + λ∂|·|)⁻¹. */
export const softThreshold = (x: number, lambda = 1): number => (Math.abs(x) <= lambda ? 0 : x - Math.sign(x) * lambda)

/** Pieces of gr(I + λ∂|x|) clipped to the window [−3, 3]² (λ = 1): z − 1 on [−2, 0], riser, z + 1 on [0, 2]. */
export function tiltedPieces(lambda = 1, bound = 3): V2[][] {
  const lo = Math.max(-bound, -bound + lambda)
  const hi = Math.min(bound, bound - lambda)
  return [
    [[lo, lo - lambda], [0, -lambda]],
    [[0, -lambda], [0, lambda]],
    [[0, lambda], [hi, hi + lambda]],
  ]
}

/* ───────────────────────── f9-2: monotone and non-monotone relations ───────────────────────── */

export const cubicF92 = (x: number): number => x ** 3 - x
export const F92_KINK = 1 / Math.sqrt(3)
/** (u − v)(x − y) for two points of a relation: negative means the pair violates monotonicity. */
export const monotonePair = (a: V2, b: V2): number => (a[1] - b[1]) * (a[0] - b[0])
export const F92_PAIR: [V2, V2] = [[-0.5, cubicF92(-0.5)], [0.5, cubicF92(0.5)]]

/* ───────────────────────── f9-4: Lipschitz constant of the gradient step ───────────────────────── */

export const gradStepFactor = (alpha: number, m: number, L: number): number => Math.max(Math.abs(1 - alpha * m), Math.abs(1 - alpha * L))
export const bestStep = (m: number, L: number): number => 2 / (m + L)
export const bestFactor = (m: number, L: number): number => (L - m) / (L + m)
export const contractionLimit = (L: number): number => 2 / L

/* ───────────────────────── i9-1: damped rotation ───────────────────────── */

export const I91_DEFAULT = { phi: 90, theta: 0.5, N: 20, x0: [1, 0] as V2 }
const rad = (deg: number): number => (deg * Math.PI) / 180

/** Contraction factor q = √(1 − 2θ(1 − θ)(1 − cos φ)) of x ↦ (1 − θ)x + θ R_φ x (φ in degrees). */
export function dampedFactor(phiDeg: number, theta: number): number {
  return Math.sqrt(Math.max(0, 1 - 2 * theta * (1 - theta) * (1 - Math.cos(rad(phiDeg)))))
}
/** Iterates x⁰ … x^N of the damped iteration. */
export function dampedRotation(phiDeg: number, theta: number, N: number, x0: V2): V2[] {
  const c = Math.cos(rad(phiDeg))
  const s = Math.sin(rad(phiDeg))
  const out: V2[] = [[x0[0], x0[1]]]
  let x: V2 = [x0[0], x0[1]]
  for (let k = 0; k < N; k++) {
    const fx: V2 = [c * x[0] - s * x[1], s * x[0] + c * x[1]]
    x = [(1 - theta) * x[0] + theta * fx[0], (1 - theta) * x[1] + theta * fx[1]]
    out.push(x)
  }
  return out
}
export const rotate = (phiDeg: number, x: V2): V2 => [Math.cos(rad(phiDeg)) * x[0] - Math.sin(rad(phiDeg)) * x[1], Math.sin(rad(phiDeg)) * x[0] + Math.cos(rad(phiDeg)) * x[1]]
export const norm2 = (x: V2): number => Math.hypot(x[0], x[1])
/** Residual factor ‖F(x) − x‖ = 2 sin(φ/2) ‖x‖. */
export const rotationResidualFactor = (phiDeg: number): number => 2 * Math.sin(rad(phiDeg) / 2)
export const bestDampedFactor = (phiDeg: number): number => Math.abs(Math.cos(rad(phiDeg) / 2))

export type Status91 = 'origin' | 'zero-theta' | 'identity' | 'plain' | 'instant' | null
/** Worded special cases of i9-1 in priority order (null: nothing special). */
export function status91(phiDeg: number, theta: number, x0: V2): Status91 {
  if (norm2(x0) < 1e-12) return 'origin'
  if (theta === 0) return 'zero-theta'
  if (phiDeg === 0) return 'identity'
  if (theta === 1) return 'plain'
  if (phiDeg === 180 && Math.abs(theta - 0.5) < 1e-9) return 'instant'
  return null
}

/* ───────────────────────── i9-2: gradient vs proximal point on (a/2)x² ───────────────────────── */

export const I92_DEFAULT = { a: 2, lambda: 1.5, x0: 1, K: 10 }
export const FLOOR_I92 = 1e-6
export const OVERFLOW_I92 = 1e15

export const gradFactor = (lambda: number, a: number): number => 1 - lambda * a
export const proxFactor = (lambda: number, a: number): number => 1 / (1 + lambda * a)
export const stabilityThreshold = (a: number): number => 2 / a
export const gdIterate = (k: number, lambda: number, a: number, x0: number): number => gradFactor(lambda, a) ** k * x0
export const ppIterate = (k: number, lambda: number, a: number, x0: number): number => proxFactor(lambda, a) ** k * x0

/** Symmetric log-style scale sign(x) log10(1 + |x| / 10⁻⁶) so growth and decay are both visible. */
export const symlog = (x: number): number => Math.sign(x) * Math.log10(1 + Math.abs(x) / FLOOR_I92)

export type GradStatus = 'minimizer-start' | 'one-step' | 'oscillates-forever' | 'diverges' | 'converges'
export function gradStatus(lambda: number, a: number, x0: number): GradStatus {
  if (x0 === 0) return 'minimizer-start'
  const f = Math.abs(gradFactor(lambda, a))
  if (f < 1e-9) return 'one-step'
  if (Math.abs(f - 1) < 1e-9) return 'oscillates-forever'
  return f > 1 ? 'diverges' : 'converges'
}

/* ───────────────────────── f9-5: proximal gradient on ½xᵀQx − cᵀx + ‖x‖₁ ───────────────────────── */

export const F95_Q = [[2, 1], [1, 2]] as const
export const F95_C: V2 = [3, 0.5]
export const F95_LAMBDA = 1 / 3
export const F95_OPT: V2 = [1, 0]

export const phi95 = (x: V2): number => 0.5 * (2 * x[0] * x[0] + 2 * x[0] * x[1] + 2 * x[1] * x[1]) - F95_C[0] * x[0] - F95_C[1] * x[1] + Math.abs(x[0]) + Math.abs(x[1])
export const smoothGrad95 = (x: V2): V2 => [2 * x[0] + x[1] - F95_C[0], x[0] + 2 * x[1] - F95_C[1]]

export interface ProxStep {
  x: V2
  forward: V2
  next: V2
}
/** k = 0 … K−1: forward point x − λ(Qx − c) and x⁺ = S_λ(forward). */
export function proxGradRun(K: number, start: V2 = [0, 0], lambda = F95_LAMBDA): ProxStep[] {
  const out: ProxStep[] = []
  let x = start
  for (let k = 0; k < K; k++) {
    const g = smoothGrad95(x)
    const forward: V2 = [x[0] - lambda * g[0], x[1] - lambda * g[1]]
    const next: V2 = [softThreshold(forward[0], lambda), softThreshold(forward[1], lambda)]
    out.push({ x, forward, next })
    x = next
  }
  return out
}
