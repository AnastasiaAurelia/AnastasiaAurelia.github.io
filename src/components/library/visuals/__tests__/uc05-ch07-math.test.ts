import { describe, expect, it } from 'vitest'
import { caseOf, cnum, decayRate, F73_PEAKS, F73_TOUCH_T, F73_ZEROS, f73Env, f73X, f74Sol, F74_THRESHOLD_SLOPE, i71Info, I71_DEFAULT, lambdaCurve, lambdaPieces, locusCurves, locusRoots, num, realExtremum, rootsOf, solution, sweepInfo, zerosOf } from '../uc05/math-ch07'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC05 ch7 — roots and exact solutions (f7-2)', () => {
  it('b = 2, 4, 6 with m = 1, k = 4: roots and the three closed forms', () => {
    const r2 = rootsOf(1, 2, 4)
    expect(r2.kind).toBe('complex')
    if (r2.kind === 'complex') {
      close(r2.re, -1)
      close(r2.im, 1.7321, 5e-5)
    }
    expect(rootsOf(1, 4, 4)).toEqual({ kind: 'double', r: -2 })
    const r6 = rootsOf(1, 6, 4)
    expect(r6.kind).toBe('real')
    if (r6.kind === 'real') {
      close(r6.r1, -0.7639, 5e-5)
      close(r6.r2, -5.2361, 5e-5)
    }
    const s3 = Math.sqrt(3)
    for (const t of [0, 0.5, 1, 2.7, 6]) {
      close(solution(1, 2, 4, 1, 0).x(t), Math.exp(-t) * (Math.cos(s3 * t) + Math.sin(s3 * t) / s3))
      close(solution(1, 4, 4, 1, 0).x(t), (1 + 2 * t) * Math.exp(-2 * t))
      close(solution(1, 6, 4, 1, 0).x(t), 1.1708 * Math.exp(-0.7639 * t) - 0.1708 * Math.exp(-5.2361 * t), 2e-4)
    }
  })
  it('f7-5 check values at t = 1…4 for b = 2, 4, 6', () => {
    const want = { 2: [0.1506, -0.1531, -0.0023, 0.021], 4: [0.406, 0.0916, 0.0174, 0.003], 6: [0.5445, 0.2541, 0.1184, 0.0551] } as const
    for (const b of [2, 4, 6] as const) [1, 2, 3, 4].forEach((t, i) => close(solution(1, b, 4, 1, 0).x(t), want[b][i], 6e-5))
  })
  it('the roots on the locus: |s| = 2 for b ≤ 4 and real afterwards; locus endpoints', () => {
    for (const b of [0, 1, 2, 3.5, 4]) for (const [re, im] of locusRoots(b)) close(Math.hypot(re, im), 2, 1e-9)
    expect(locusRoots(4)).toEqual([[-2, 0]])
    expect(locusRoots(6)).toHaveLength(2)
    const c = locusCurves(10)
    close(c.upper[0][1], 2)
    close(c.upper[c.upper.length - 1][0], -2)
    close(c.near[c.near.length - 1][0], (-10 + Math.sqrt(84)) / 2)
    close(c.far[c.far.length - 1][0], (-10 - Math.sqrt(84)) / 2)
  })
})

describe('UC05 ch7 — f7-3 x″ + 2x′ + 10x = 0', () => {
  it('closed forms agree, zeros are π/3 apart, peaks shrink by e^(−2π/3) = 0.1231', () => {
    for (const t of [0, 0.4, 1.2, 3.3, 5]) close(solution(1, 2, 10, 1, 0).x(t), f73X(t))
    const spec = [0.6308, 1.678, 2.7252, 3.7724, 4.8196]
    expect(F73_ZEROS).toHaveLength(5)
    F73_ZEROS.forEach((z, i) => {
      close(z, spec[i], 2e-4)
      close(f73X(z), 0, 1e-12)
    })
    for (let i = 1; i < F73_ZEROS.length; i++) close(F73_ZEROS[i] - F73_ZEROS[i - 1], Math.PI / 3)
    close(f73X(F73_PEAKS[0]), 1)
    close(f73X(F73_PEAKS[1]), 0.1231, 5e-5)
    close(f73X(F73_PEAKS[2]), 0.01516, 5e-6)
    close(f73X(Math.PI / 3), -0.3509, 5e-5)
    close(F73_TOUCH_T, 1.1544, 5e-5)
    close(f73Env(F73_TOUCH_T), 0.3323, 1e-4)
    close(-f73Env(F73_TOUCH_T), f73X(F73_TOUCH_T), 1e-12)
    expect(F73_TOUCH_T).toBeGreaterThan(Math.PI / 3)
  })
  it('the maxima are stationary points but not the points of touching the envelope', () => {
    const s = solution(1, 2, 10, 1, 0)
    for (const t of F73_PEAKS) close(s.v(t), 0, 1e-12)
    expect(Math.abs(f73X(F73_PEAKS[1]) - f73Env(F73_PEAKS[1]))).toBeGreaterThan(1e-3)
  })
})

describe('UC05 ch7 — f7-4 overdamped saloon door', () => {
  it('roots −0.5, −2.5; A crosses once at 0.1551, minimum −0.3404 at 0.9598; B never crosses; C peaks 0.4765 at 0.6209', () => {
    const r = rootsOf(0.5, 1.5, 0.625)
    expect(r.kind).toBe('real')
    if (r.kind === 'real') {
      close(r.r1, -0.5)
      close(r.r2, -2.5)
    }
    const A = f74Sol(-2)
    const B = f74Sol(-0.5)
    const C = f74Sol(1)
    for (const t of [0, 1, 3]) {
      close(A.x(t), -0.6875 * Math.exp(-t / 2) + 0.9375 * Math.exp((-5 * t) / 2))
      close(B.x(t), 0.0625 * Math.exp(-t / 2) + 0.1875 * Math.exp((-5 * t) / 2))
      close(C.x(t), 0.8125 * Math.exp(-t / 2) - 0.5625 * Math.exp((-5 * t) / 2))
    }
    const zA = zerosOf(A.form, 6)
    expect(zA).toHaveLength(1)
    close(zA[0], 0.1551, 5e-5)
    expect(zerosOf(B.form, 6)).toHaveLength(0)
    expect(zerosOf(C.form, 6)).toHaveLength(0)
    const tA = realExtremum(A.form) as number
    close(tA, 0.9598, 5e-5)
    close(A.x(tA), -0.3404, 5e-5)
    const tC = realExtremum(C.form) as number
    close(tC, 0.6209, 5e-5)
    close(C.x(tC), 0.4765, 5e-5)
    close(F74_THRESHOLD_SLOPE, -0.625)
  })
  it('crossing happens exactly when x′(0) < r2·x0', () => {
    for (const v0 of [-3, -2, -0.7, -0.626, -0.624, 0, 2]) {
      const crosses = zerosOf(f74Sol(v0).form, 50).length > 0
      expect(crosses).toBe(v0 < F74_THRESHOLD_SLOPE)
    }
  })
})

describe('UC05 ch7 — f7-5 decay rate λ(b)', () => {
  it('key points and the one-sided formulas', () => {
    const keys: [number, number][] = [[2, 1], [3, 1.5], [4, 2], [5, 1], [6, 0.7639], [8, 0.5359]]
    for (const [b, l] of keys) {
      close(lambdaCurve(b), l, 5e-5)
      close(decayRate(1, b, 4), l, 5e-5)
    }
    const { left, right } = lambdaPieces()
    expect(left[left.length - 1]).toEqual([4, 2])
    expect(right[0]).toEqual([4, 2])
    expect(left).toHaveLength(201)
    expect(right).toHaveLength(301)
  })
})

describe('UC05 ch7 — i7-1 workbench', () => {
  it('default readouts: D = −1.1875, roots −0.25 ± 1.0897i, p, ω0, ω_d, period, spacing, ratio', () => {
    const i = i71Info(I71_DEFAULT)
    close(i.D, -1.1875)
    expect(i.kase).toBe('underdamped')
    expect(i.roots.kind).toBe('complex')
    if (i.roots.kind === 'complex') {
      expect(num(i.roots.re)).toBe('−0.2500')
      expect(num(i.roots.im)).toBe('1.0897')
      expect(cnum(i.roots.re, i.roots.im)).toBe('−0.2500 + 1.0897 i')
    }
    expect(num(i.p)).toBe('0.2500')
    expect(num(i.omega0)).toBe('1.1180')
    expect(num(i.omegaD as number)).toBe('1.0897')
    expect(num(i.period as number)).toBe('5.7658')
    expect(num(i.spacing as number)).toBe('2.8829')
    expect(num(i.ratio as number)).toBe('0.2366')
    expect(i.zeros).toHaveLength(4)
    for (let k = 1; k < i.zeros.length; k++) close(i.zeros[k] - i.zeros[k - 1], i.spacing as number, 1e-9)
  })
  it('case labels, including the tolerance of the repeated root and b = 0', () => {
    expect(caseOf(1, 0, 4)).toBe('undamped')
    expect(caseOf(1, 4, 4)).toBe('critical')
    expect(caseOf(1, 4 + 1e-12, 4)).toBe('critical')
    expect(caseOf(1, 6, 4)).toBe('overdamped')
    expect(caseOf(1, 1, 4)).toBe('underdamped')
    const u = i71Info({ ...I71_DEFAULT, b: 0 })
    expect(u.kase).toBe('undamped')
    close(u.omegaD as number, u.omega0)
    close(u.ratio as number, 1)
    const c = i71Info({ m: 1, b: 4, k: 4, x0: 1, v0: 0 })
    expect(c.omegaD).toBeNull()
    expect(c.period).toBeNull()
    expect(c.ratio).toBeNull()
  })
  it('the zero solution has no zeros and zero amplitude; solution matches the initial data', () => {
    const z = i71Info({ ...I71_DEFAULT, x0: 0, v0: 0 })
    expect(z.zeroSolution).toBe(true)
    expect(z.zeros).toEqual([])
    expect(z.maxX).toBe(0)
    for (const s of [I71_DEFAULT, { m: 1, b: 4, k: 4, x0: 0.5, v0: -1 }, { m: 0.2, b: 6, k: 1, x0: -1, v0: 3 }, { m: 1, b: 0, k: 4, x0: 1, v0: 2 }]) {
      const i = i71Info(s)
      close(i.sol.x(0), s.x0, 1e-9)
      close(i.sol.v(0), s.v0, 1e-9)
    }
  })
  it('the solution satisfies the ODE (finite-difference residual)', () => {
    for (const s of [I71_DEFAULT, { m: 1, b: 4, k: 4, x0: 0.5, v0: -1 }, { m: 0.5, b: 5, k: 1, x0: -1, v0: 3 }]) {
      const { x } = i71Info(s).sol
      for (const t of [0.5, 2, 5]) {
        const h = 1e-4
        const xdd = (x(t + h) - 2 * x(t) + x(t - h)) / (h * h)
        const xd = (x(t + h) - x(t - h)) / (2 * h)
        close(s.m * xdd + s.b * xd + s.k * x(t), 0, 2e-4)
      }
    }
  })
  it('overdamped crossing: one zero or none', () => {
    const cross = i71Info({ m: 1, b: 6, k: 4, x0: 1, v0: -8 })
    expect(cross.zeros).toHaveLength(1)
    close(cross.sol.x(cross.zeros[0]), 0, 1e-9)
    expect(i71Info({ m: 1, b: 6, k: 4, x0: 1, v0: 0 }).zeros).toHaveLength(0)
  })
})

describe('UC05 ch7 — i7-2 sweep', () => {
  it('defaults: roots −1 ± 1.7321i, λ = 1, ln(100)/λ = 4.61; b = 0 and b = 10', () => {
    const s = sweepInfo(2)
    expect(s.kase).toBe('underdamped')
    close(s.lambda, 1)
    expect(num(s.t1pct as number, 2)).toBe('4.61')
    const z = sweepInfo(0)
    expect(z.kase).toBe('undamped')
    close(z.lambda, 0)
    expect(z.t1pct).toBeNull()
    expect(sweepInfo(4).kase).toBe('critical')
    close(sweepInfo(4).lambda, 2)
    close(sweepInfo(10).lambda, (10 - Math.sqrt(84)) / 2)
    const peak = Math.max(...Array.from({ length: 1001 }, (_, i) => sweepInfo(i / 100).lambda))
    close(peak, 2)
  })
  it('number formatting never prints NaN or minus zero', () => {
    expect(num(Number.NaN)).toBe('not applicable')
    expect(num(-0.00001)).toBe('0.0000')
    expect(cnum(-0.5, 0)).toBe('−0.5000 + 0.0000 i')
  })
})
