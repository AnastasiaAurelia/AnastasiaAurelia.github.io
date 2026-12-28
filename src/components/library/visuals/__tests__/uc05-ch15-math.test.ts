import { describe, expect, it } from 'vitest'
import {
  F152_PANELS,
  F153_D2,
  F153_PEAK,
  F153_PEAK_W,
  I151_DEFAULT,
  I152_DEFAULT,
  f151A,
  f151B,
  f153Gain,
  gain,
  i151Curve,
  i151Info,
  i152Info,
  i152Range,
  i152X,
  pAbs,
  piecesAround,
} from '../uc05/math-ch15'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC05 ch15 — f15-1 magnitude near poles', () => {
  it('values quoted in the spec', () => {
    close(f151A(0.1), 10, 1e-9)
    close(f151A(0.01), 100, 1e-9)
    close(f151A(1), 1, 1e-12)
    close(f151A(-2), 0.5, 1e-12)
    close(f151A(3), 0.3333, 1e-4)
    close(f151B(0), 0.25, 1e-12)
    close(f151B(3), 0.2, 1e-12)
    close(f151B(-3), 0.2, 1e-12)
    close(f151B(2.1), 2.439, 1e-3)
    close(f151B(1.9), 2.564, 1e-3)
  })
  it('curve pieces never contain a pole and are broken at each pole', () => {
    const left = piecesAround(f151A, -3, 3, [0])
    expect(left.length).toBe(2)
    const right = piecesAround(f151B, -4, 4, [-2, 2])
    expect(right.length).toBe(3)
    for (const piece of [...left, ...right]) for (const [x, y] of piece) {
      expect(Number.isFinite(y)).toBe(true)
      expect(Math.abs(x)).not.toBe(2)
      expect(x).not.toBe(0)
    }
    // the pieces reach above the axis top 4 on both sides of a pole
    expect(Math.max(...left[0].map((p) => p[1]))).toBeGreaterThan(4)
    expect(Math.max(...left[1].map((p) => p[1]))).toBeGreaterThan(4)
  })
})

describe('UC05 ch15 — f15-2 dictionary of poles', () => {
  it('marked values and vertical ranges', () => {
    const [a, b, c, d, e, f] = F152_PANELS
    close(a.f(3), 0.0498, 1e-4)
    close(b.f(10), 0.0498, 1e-4)
    close(c.f(10), 7.389, 1e-3)
    expect(a.mark?.[0]).toBe(3)
    close(d.f(Math.PI / 3), -1, 1e-9)
    // (d) is a full-amplitude cosine at late times
    let mx = 0
    for (let t = 9; t <= 10; t += 0.001) mx = Math.max(mx, Math.abs(d.f(t)))
    close(mx, 1, 1e-3)
    // all curves fit inside the declared vertical range
    for (const p of [a, b, c, d, e, f]) for (let i = 0; i <= 1000; i++) {
      const v = p.f(i / 100)
      expect(v).toBeLessThanOrEqual(p.y[1] + 1e-9)
      expect(v).toBeGreaterThanOrEqual(p.y[0] - 1e-9)
      if (p.env) expect(Math.abs(v)).toBeLessThanOrEqual(p.env(i / 100) + 1e-9)
    }
    close(f.f(10), Math.exp(2) * Math.cos(30), 1e-9)
    expect(Math.exp(2)).toBeLessThan(8)
  })
})

describe('UC05 ch15 — f15-3 gain as 1/(d1 d2)', () => {
  it('values quoted in the spec', () => {
    close(f153Gain(0), 0.1, 1e-12)
    close(f153Gain(3), 0.1644, 1e-4)
    close(f153Gain(Math.sqrt(8)), 1 / 6, 1e-12)
    close(f153Gain(5), 0.0555, 1e-4)
    close(F153_D2, 6.083, 1e-3)
    close(1 / (1 * F153_D2), f153Gain(3), 1e-12)
    expect(F153_PEAK_W).toBeLessThan(3)
    close(F153_PEAK, 1 / 6, 1e-12)
    // ω = √8 is the maximum
    for (let w = 0; w <= 8; w += 0.01) expect(f153Gain(w)).toBeLessThanOrEqual(F153_PEAK + 1e-12)
  })
})

describe('UC05 ch15 — i15-1 spring poles and amplitude response', () => {
  it('defaults reproduce the readouts', () => {
    const i = i151Info(I151_DEFAULT)
    expect(i.complex).toBe(true)
    close(i.sigma, 0.375, 1e-12)
    close(i.beta, 1.364, 1e-3)
    close(i.d1, 0.522, 1e-3)
    close(i.d2, 2.393, 1e-3)
    close(i.product, 1.25, 1e-3)
    close(i.G, 1.6, 1e-3)
    expect(i.resonance).toBe(true)
    close(i.wr ?? NaN, 1.311, 1e-3)
    close(i.peak, 1.956, 1e-3)
  })
  it('G = k/(d1 d2) for complex and real poles; G(0) = 1', () => {
    for (const [b, k, w] of [[0.75, 2, 1], [0.2, 4, 1.7], [3, 1, 0.8], [4, 0.1, 2.2], [1.5, 2, 3]] as const) {
      const i = i151Info({ b, k, w })
      close(k / i.product, i.G, 1e-9)
      close(gain(b, k, 0), 1, 1e-12)
      close(pAbs(b, k, w), i.product, 1e-9)
    }
  })
  it('the peak is the maximum of the curve and sits at ω_r when b² < 2k', () => {
    for (const [b, k] of [[0.75, 2], [0.2, 4], [1, 2]] as const) {
      const i = i151Info({ b, k, w: 1 })
      let mx = 0
      let at = 0
      for (let w = 0; w <= 5; w += 0.0005) {
        const g = gain(b, k, w)
        if (g > mx) {
          mx = g
          at = w
        }
      }
      close(mx, i.peak, 1e-3)
      close(at, i.wr ?? NaN, 2e-3)
    }
  })
  it('no practical resonance when b² ≥ 2k (also for complex poles with 2k ≤ b² < 4k), gain falls from G(0)', () => {
    const i = i151Info({ b: 2.5, k: 2, w: 1 }) // 6.25 ≥ 4 = 2k (no resonance); 6.25 < 8 = 4k (complex poles)
    expect(i.complex).toBe(true)
    expect(i.resonance).toBe(false)
    expect(i.top).toBe(1.2)
    const n = i151Info({ b: 2.5, k: 3.2, w: 1 }) // 6.25 < 2k = 6.4: complex, resonance exists
    expect(n.complex).toBe(true)
    expect(n.resonance).toBe(true)
    const q = i151Info({ b: 2.6, k: 3.2, w: 1 }) // 6.76 ≥ 6.4 and < 12.8: complex, no resonance
    expect(q.complex).toBe(true)
    expect(q.resonance).toBe(false)
    for (let w = 0; w < 5; w += 0.05) expect(gain(2.6, 3.2, w + 0.05)).toBeLessThan(gain(2.6, 3.2, w))
  })
  it('b = 0: poles on the imaginary axis, infinite gain at ω = √k, clipped at 12, never NaN in readouts', () => {
    const i = i151Info({ b: 0, k: 1, w: 1 })
    expect(i.undamped).toBe(true)
    expect(i.infinite).toBe(true)
    expect(i.top).toBe(12)
    expect(i.peak).toBe(Infinity)
    expect(i.sigma).toBe(0)
    close(i.beta, 1, 1e-12)
    const curve = i151Curve(0, 1)
    expect(curve.some((p) => Number.isNaN(p[1]))).toBe(true)
    expect(i151Info({ b: 0, k: 2, w: 1 }).infinite).toBe(false)
  })
})

describe('UC05 ch15 — i15-2 verdict and numbers', () => {
  it('defaults: stable, dominant −0.50, τ = 2.00, 9.21, period 2.09', () => {
    const i = i152Info(I152_DEFAULT)
    expect(i.verdict).toBe('stable')
    expect(i.verdictText).toBe('stable: all poles in the open left half-plane')
    close(i.dominant, -0.5, 1e-12)
    close(i.tau ?? NaN, 2, 1e-12)
    close(i.onePercent ?? NaN, 9.21, 5e-3)
    close(i.period ?? NaN, 2.09, 5e-3)
    expect(i.doubling).toBeNull()
  })
  it('marginal within 0.0005, unstable beyond, doubling time ln2/a', () => {
    expect(i152Info({ ...I152_DEFAULT, a: 0 }).verdict).toBe('marginal')
    expect(i152Info({ ...I152_DEFAULT, a: -0.0004 }).verdict).toBe('marginal')
    expect(i152Info({ ...I152_DEFAULT, a: -0.0006 }).verdict).toBe('stable')
    const u = i152Info({ ...I152_DEFAULT, a: 0.5 })
    expect(u.verdict).toBe('unstable')
    close(u.doubling ?? NaN, Math.LN2 / 0.5, 1e-12)
    expect(u.tau).toBeNull()
    expect(u.onePercent).toBeNull()
  })
  it('extra real pole decides the verdict when it is right-most; β = 0 is a double pole with no period', () => {
    const s = { ...I152_DEFAULT, extra: true, r: 0.3 }
    const i = i152Info(s)
    expect(i.verdict).toBe('unstable')
    close(i.dominant, 0.3, 1e-12)
    const off = i152Info({ ...s, extra: false })
    expect(off.verdict).toBe('stable')
    const d = i152Info({ ...I152_DEFAULT, beta: 0 })
    expect(d.double).toBe(true)
    expect(d.period).toBeNull()
    close(i152X({ ...I152_DEFAULT, beta: 0 }, 2), Math.exp(-1), 1e-12)
  })
  it('signal: x(0) = 1 (+1 with the extra pole); range 2…20 with the exceeds flag', () => {
    close(i152X(I152_DEFAULT, 0), 1, 1e-12)
    close(i152X({ ...I152_DEFAULT, extra: true }, 0), 2, 1e-12)
    expect(i152Range(I152_DEFAULT)).toEqual({ top: 2, exceeds: false })
    const g = i152Range({ ...I152_DEFAULT, a: 2 })
    expect(g.top).toBe(20)
    expect(g.exceeds).toBe(true)
    const mid = i152Range({ ...I152_DEFAULT, a: 0.1 })
    expect(mid.top).toBeGreaterThanOrEqual(5)
    expect(mid.top).toBeLessThanOrEqual(20)
  })
})
