/**
 * UC06 chapter 12 — interchanging limits, power series, approximation: pure maths for f12-1 … f12-3, i12-1 (power
 * series and the M-test) and i12-2 (Weierstrass polynomials). Plain TypeScript so it can be unit-tested.
 */

export type Pt = [number, number]

/* ───────────── f12-1: the ε/3 argument ───────────── */

export const fT121 = (x: number): number => x * x
export const fM121 = (x: number): number => x * x + 0.08 * Math.sin(10 * x)

export const F121 = (() => {
  const c = 0.5
  const x = 0.56
  const eps = 0.3
  return {
    c,
    x,
    eps,
    third: eps / 3,
    fc: fT121(c),
    fMc: fM121(c),
    fx: fT121(x),
    fMx: fM121(x),
    gapX: Math.abs(fT121(x) - fM121(x)),
    mid: Math.abs(fM121(x) - fM121(c)),
    gapC: Math.abs(fM121(c) - fT121(c)),
    total: Math.abs(fT121(x) - fT121(c)),
    maxGap: 0.08,
  }
})()

/* ───────────── f12-2: sqrt(x² + 1/n²) ───────────── */

export const fn122 = (n: number, x: number): number => Math.sqrt(x * x + 1 / (n * n))
export const dfn122 = (n: number, x: number): number => x / Math.sqrt(x * x + 1 / (n * n))
export const sgn122 = (x: number): number => (x > 0 ? 1 : x < 0 ? -1 : 0)
export const F122 = { ns: [1, 2, 4, 8], halfBand: 0.2 }

/* ───────────── i12-1: power series ───────────── */

export type Ser121 = 'A' | 'B' | 'C'

export interface DefSer {
  id: Ser121
  label: string
  rho: number
  rMax: number
  yClip: [number, number]
  /** first index of the series (0 for A, C; 1 for B) */
  j0: number
}

export const DEFS_SER: DefSer[] = [
  { id: 'A', label: 'A: Σ xʲ (geometric)', rho: 1, rMax: 0.99, yClip: [-5, 30], j0: 0 },
  { id: 'B', label: 'B: Σ xʲ/j²', rho: 1, rMax: 1, yClip: [-2, 2], j0: 1 },
  { id: 'C', label: 'C: Σ xʲ/j! (exponential)', rho: Infinity, rMax: 3, yClip: [-1, 25], j0: 0 },
]
export const defSer = (id: Ser121): DefSer => DEFS_SER.find((d) => d.id === id) ?? DEFS_SER[0]
export const DEFAULT121 = { ser: 'A' as Ser121, r: 0.8, n: 10 }
export const TERMS_TOL = 0.01
const B_TERMS = 20000
const C_TERMS = 170
const PI2_6 = (Math.PI * Math.PI) / 6

/** Coefficient a_j. */
export function coef121(id: Ser121, j: number): number {
  if (id === 'A') return 1
  if (id === 'B') return j >= 1 ? 1 / (j * j) : 0
  let f = 1
  for (let i = 2; i <= j; i++) f *= i
  return 1 / f
}

/** Sum f(x) of the series (B at x = ±1 uses the exact values π²/6 and −π²/12; |x| < 1 sums until the terms vanish, at most 20000). */
export function sum121(id: Ser121, x: number): number {
  if (id === 'A') return 1 / (1 - x)
  if (id === 'C') return Math.exp(x)
  if (x === 1) return PI2_6
  if (x === -1) return -PI2_6 / 2
  let s = 0
  let p = 1
  for (let j = 1; j <= B_TERMS; j++) {
    p *= x
    const t = p / (j * j)
    s += t
    if (Math.abs(p) < 1e-18) break
  }
  return s
}

/** Sum f'(x) of the derived series; null where it diverges (B at x = 1) or is not defined. */
export function dsum121(id: Ser121, x: number): number | null {
  if (id === 'A') return 1 / ((1 - x) * (1 - x))
  if (id === 'C') return Math.exp(x)
  if (x >= 1) return null
  if (x === 0) return 1
  return -Math.log(1 - x) / x
}

/** Partial sums s_k(x), k = 0 … nMax (index = k) and derived partial sums s_k'(x). */
export function partials121(id: Ser121, x: number, nMax: number): { s: number[]; d: number[] } {
  const s: number[] = [id === 'B' ? 0 : 1]
  const d: number[] = [0]
  let p = 1 // x^j
  let t = 1 // C: x^j / j!
  for (let j = 1; j <= nMax; j++) {
    const pPrev = p // x^(j−1)
    p *= x
    let term = 0
    let dterm = 0
    if (id === 'A') {
      term = p
      dterm = j * pPrev
    } else if (id === 'B') {
      term = p / (j * j)
      dterm = pPrev / j
    } else {
      const tPrev = t
      t = (t * x) / j
      term = t
      dterm = tPrev
    }
    s.push(s[j - 1] + term)
    d.push(d[j - 1] + dterm)
  }
  if (id === 'A') s[0] = 1
  return { s, d }
}

export interface Bounds121 {
  /** M-test tail Σ_{j>n} |a_j| r^j */
  B: number
  /** derived tail Σ_{j>n} j|a_j| r^{j−1}; null where the derived series diverges */
  Bd: number | null
}

/** M-test bounds B_n and B'_n at radius r. */
export function bounds121(id: Ser121, r: number, n: number): Bounds121 {
  if (id === 'A') {
    const B = r ** (n + 1) / (1 - r)
    const Bd = ((n + 1) * r ** n * (1 - r) + r ** (n + 1)) / ((1 - r) * (1 - r))
    return { B, Bd }
  }
  if (id === 'B') {
    let B: number
    if (r >= 1) {
      let part = 0
      for (let j = 1; j <= n; j++) part += 1 / (j * j)
      B = PI2_6 - part
    } else {
      B = 0
      let p = r ** (n + 1)
      for (let j = n + 1; j <= B_TERMS; j++) {
        B += p / (j * j)
        p *= r
        if (p < 1e-20) break
      }
    }
    if (r >= 1) return { B, Bd: null }
    let Bd = 0
    let p = r ** n
    for (let j = n + 1; j <= B_TERMS; j++) {
      Bd += p / j
      p *= r
      if (p < 1e-20) break
    }
    return { B, Bd }
  }
  // C: Σ_{j>n} r^j/j!  and  Σ_{k≥n} r^k/k!
  let t = 1
  for (let j = 1; j <= n + 1; j++) t = (t * r) / j // r^(n+1)/(n+1)!
  let B = 0
  let u = t
  for (let j = n + 1; j < C_TERMS; j++) {
    B += u
    u = (u * r) / (j + 1)
  }
  let tn = 1
  for (let j = 1; j <= n; j++) tn = (tn * r) / j // r^n/n!
  return { B, Bd: B + tn }
}

/** Smallest n with the M-test bound B_n < 0.01 (null if none up to 20000). */
export function termsNeeded121(id: Ser121, r: number): number | null {
  if (id === 'A') {
    for (let n = 0; n <= 20000; n++) if (r ** (n + 1) / (1 - r) < TERMS_TOL) return n
    return null
  }
  if (id === 'C') {
    for (let n = 0; n <= 200; n++) if (bounds121(id, r, n).B < TERMS_TOL) return n
    return null
  }
  if (r >= 1) {
    let part = 0
    for (let n = 0; n <= 20000; n++) {
      if (n > 0) part += 1 / (n * n)
      if (PI2_6 - part < TERMS_TOL) return n
    }
    return null
  }
  // r < 1: B_n = Σ_{j>n} r^j/j² = (total) − (partial sum), decreasing in n
  const total = sum121('B', r)
  let part = 0
  let p = 1
  for (let n = 0; n <= B_TERMS; n++) {
    if (n > 0) {
      p *= r
      part += p / (n * n)
    }
    if (total - part < TERMS_TOL) return n
  }
  return null
}

export interface Series121 {
  x: number[]
  f: number[]
  fd: (number | null)[]
}

/** The exact sums f and f' on 2001 equally spaced points of [−r, r]. */
export function exact121(id: Ser121, r: number, N = 2000): Series121 {
  const x: number[] = []
  const f: number[] = []
  const fd: (number | null)[] = []
  for (let i = 0; i <= N; i++) {
    const xi = r * ((2 * i) / N - 1)
    x.push(xi)
    f.push(sum121(id, xi))
    fd.push(dsum121(id, xi))
  }
  return { x, f, fd }
}

export interface Errors121 {
  e: number
  eAt: number
  ed: number | null
  s: number[]
  sd: number[]
}

/** Largest errors e_n = max |f − s_n| and e'_n = max |f' − s_n'| on the grid, plus the partial-sum curves. */
export function errors121(id: Ser121, ex: Series121, n: number): Errors121 {
  let e = 0
  let eAt = 0
  let ed: number | null = 0
  const s: number[] = []
  const sd: number[] = []
  for (let i = 0; i < ex.x.length; i++) {
    const { s: ps, d: pd } = partials121(id, ex.x[i], n)
    s.push(ps[n])
    sd.push(pd[n])
    const g = Math.abs(ex.f[i] - ps[n])
    if (g > e) {
      e = g
      eAt = ex.x[i]
    }
    const fd = ex.fd[i]
    if (fd === null) ed = null
    else if (ed !== null) ed = Math.max(ed, Math.abs(fd - pd[n]))
  }
  return { e, eAt, ed, s, sd }
}

/* ───────────── f12-3 / i12-2: Weierstrass kernels ───────────── */

const lnFact = (n: number): number => {
  let s = 0
  for (let i = 2; i <= n; i++) s += Math.log(i)
  return s
}

/** ln c_n with c_n = (2n+1)!/(2^(2n+1)(n!)²), via logs (no overflow). */
export const lnCn = (n: number): number => lnFact(2 * n + 1) - (2 * n + 1) * Math.LN2 - 2 * lnFact(n)
export const cn12 = (n: number): number => Math.exp(lnCn(n))

/** Kernel Q_n(t) = c_n (1 − t²)^n on [−1, 1] (0 outside). */
export function kernel12(n: number, t: number, lnc = lnCn(n)): number {
  const u = 1 - t * t
  if (u <= 0) return 0
  return Math.exp(lnc + n * Math.log(u))
}

const GL_N = 16
const GL: { x: number[]; w: number[] } = (() => {
  const x: number[] = new Array(GL_N)
  const w: number[] = new Array(GL_N)
  for (let i = 0; i < GL_N; i++) {
    let z = Math.cos((Math.PI * (i + 0.75)) / (GL_N + 0.5))
    let dp = 1
    for (let it = 0; it < 100; it++) {
      let p1 = 1
      let p2 = 0
      for (let j = 1; j <= GL_N; j++) {
        const p3 = p2
        p2 = p1
        p1 = ((2 * j - 1) * z * p2 - (j - 1) * p3) / j
      }
      dp = (GL_N * (z * p1 - p2)) / (z * z - 1)
      const dz = p1 / dp
      z -= dz
      if (Math.abs(dz) < 1e-15) break
    }
    x[i] = z
    w[i] = 2 / ((1 - z * z) * dp * dp)
  }
  return { x, w }
})()

/** ∫_a^b g with a 16-point Gauss–Legendre rule on each panel between the (sorted) breakpoints, panels no wider than `maxW`. */
export function integrate(g: (t: number) => number, a: number, b: number, breaks: number[], maxW: number): number {
  const cuts = [a, ...breaks.filter((t) => t > a && t < b).sort((p, q) => p - q), b]
  let total = 0
  for (let k = 0; k + 1 < cuts.length; k++) {
    const lo = cuts[k]
    const hi = cuts[k + 1]
    const m = Math.max(1, Math.ceil((hi - lo) / maxW))
    const h = (hi - lo) / m
    for (let q = 0; q < m; q++) {
      const c0 = lo + q * h
      const mid = c0 + h / 2
      let s = 0
      for (let i = 0; i < GL_N; i++) s += GL.w[i] * g(mid + (h / 2) * GL.x[i])
      total += (s * h) / 2
    }
  }
  return total
}

const panelW = (n: number): number => Math.min(0.05, 0.5 / Math.sqrt(n))

/** Mass of Q_n inside [−δ, δ]. */
export function mass12(n: number, delta: number): number {
  const lnc = lnCn(n)
  return integrate((t) => kernel12(n, t, lnc), -delta, delta, [0], panelW(n))
}

export type Fn122 = 'T' | 'S' | 'Q'

export interface DefW {
  id: Fn122
  label: string
  C: number
  f: (x: number) => number
  /** ω(δ): bound for the change of f within δ */
  omega: (d: number) => number
  kinks: number[]
}

export const DEFS_W: DefW[] = [
  { id: 'T', label: 'T: tent ½ − |x − ½|', C: 0.5, f: (x) => (x >= 0 && x <= 1 ? 0.5 - Math.abs(x - 0.5) : 0), omega: (d) => d, kinks: [0, 0.5, 1] },
  { id: 'S', label: 'S: sin(πx)', C: 1, f: (x) => (x >= 0 && x <= 1 ? Math.sin(Math.PI * x) : 0), omega: (d) => Math.PI * d, kinks: [0, 1] },
  { id: 'Q', label: 'Q: x(1 − x)', C: 0.25, f: (x) => (x >= 0 && x <= 1 ? x * (1 - x) : 0), omega: (d) => d, kinks: [0, 1] },
]
export const defW = (id: Fn122): DefW => DEFS_W.find((d) => d.id === id) ?? DEFS_W[0]
export const DEFAULT122 = { fn: 'T' as Fn122, n: 100, delta: 0.2 }
export const N122_MAX = 2000

/** P_n(x) = ∫_{−1}^{1} f(x + t) Q_n(t) dt, f extended by 0 outside [0, 1]. */
export function P12(id: Fn122, n: number, x: number, lnc = lnCn(n)): number {
  const d = defW(id)
  return integrate((t) => d.f(x + t) * kernel12(n, t, lnc), -1, 1, [0, ...d.kinks.map((k) => k - x)], panelW(n))
}

export interface Approx122 {
  xs: number[]
  P: number[]
  f: number[]
  e: number
  eAt: number
}

/** P_n on 201 points of [0, 1] and the largest error. */
export function approx122(id: Fn122, n: number, N = 200): Approx122 {
  const d = defW(id)
  const lnc = lnCn(n)
  const xs: number[] = []
  const P: number[] = []
  const f: number[] = []
  let e = 0
  let eAt = 0
  for (let i = 0; i <= N; i++) {
    const x = i / N
    const p = P12(id, n, x, lnc)
    xs.push(x)
    P.push(p)
    f.push(d.f(x))
    const g = Math.abs(p - d.f(x))
    if (g > e) {
      e = g
      eAt = x
    }
  }
  return { xs, P, f, e, eAt }
}

export interface Bound122 {
  m: number
  near: number
  far: number
  total: number
  /** the far term is too large to print */
  useless: boolean
}

/** The proof's bound b(n, δ) = ω(δ) + 4C√n (1 − δ²)^n and the kernel mass inside [−δ, δ]. */
export function bound122(id: Fn122, n: number, delta: number): Bound122 {
  const d = defW(id)
  const near = d.omega(delta)
  const far = 4 * d.C * Math.sqrt(n) * (1 - delta * delta) ** n
  return { m: mass12(n, delta), near, far, total: near + far, useless: far > 1e6 }
}

export const F123 = {
  ns: [1, 4, 16, 64],
  delta: 0.25,
  peaks: [0.75, 315 / 256, 2.309174, 4.539903],
  atQuarter: [0.703125, 0.950508, 0.822237, 0.072981],
  masses: [0.3672, 0.5668, 0.8586, 0.9962],
}

/** Text of the n field: whole number from 1 to 2000, else a worded message. */
export function checkN122(v: number): string | null {
  if (!Number.isFinite(v) || !Number.isInteger(v) || v < 1) return 'n must be a whole number from 1 to 2000'
  if (v > N122_MAX) return 'n must be at most 2000'
  return null
}
