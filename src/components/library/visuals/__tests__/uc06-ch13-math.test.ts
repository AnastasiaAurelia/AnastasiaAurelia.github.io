import { describe, expect, it } from 'vitest'
import {
  Gsin134,
  Gsq134,
  I133,
  K131,
  bound132,
  cStar131,
  curve132,
  deltaG131,
  dg132,
  err132,
  fmt132,
  g132,
  g133,
  n6of132,
  sample132,
  status131,
  stripRuns131,
  tail132,
  worst131,
  xn132,
  yn132,
  yWindow131,
} from '../uc06/math-ch13'

const close = (a: number, b: number, tol = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC06 ch13 — i13-1 uniform continuity game', () => {
  it('x²: exact worst gap and threshold', () => {
    close(worst131('sq', 1, 0.1).W, 0.21)
    close(worst131('sq', 3, 0.1).W, 0.61)
    close(worst131('sq', 0, 0.1).W, 0.01)
    close(worst131('sq', 0, 0.1).xStar, 0.1)
    close(worst131('sq', -2, 0.1).xStar, -2.1)
    close(cStar131(0.5, 0.1)!, 2.45)
    expect(cStar131(0.01, 0.1)).toBeNull()
    expect(cStar131(0.01, 0.5)).toBeNull()
  })
  it('1/(1+x²): sampled worst gap and guaranteed radius', () => {
    const w = worst131('rat', 1, 0.1)
    close(w.W, 0.052486, 1e-5)
    close(w.xStar, 0.9, 1e-3)
    close(K131, 0.649519, 1e-6)
    close(deltaG131(0.5), 0.7698, 1e-4)
    close(deltaG131(0.01), 0.015396, 1e-6)
  })
  it('the Lipschitz radius works at every c', () => {
    for (const c of [-20, -3, -0.5, 0, 0.577, 1, 7, 20]) {
      expect(worst131('rat', c, deltaG131(0.5)).W).toBeLessThanOrEqual(0.5)
    }
  })
  it('status and window', () => {
    expect(status131(0.21, 0.5)).toBe('works')
    expect(status131(0.61, 0.5)).toBe('bad')
    expect(status131(0.5 + 1e-14, 0.5)).toBe('border')
    const [lo, hi] = yWindow131('sq', -2, 4)
    expect(lo).toBeLessThan(0)
    expect(hi).toBeGreaterThan(16)
    const runs = stripRuns131('sq', 3, 0.1, 0.5)
    expect(runs.some((r) => !r.inside)).toBe(true)
    expect(stripRuns131('sq', 1, 0.1, 0.5).every((r) => r.inside)).toBe(true)
  })
})

describe('UC06 ch13 — f13-1 compact image', () => {
  it('points and images', () => {
    close(xn132(1), -2)
    close(yn132(1), 2)
    close(xn132(2), 1.5)
    close(yn132(2), 3.75)
    close(yn132(3), 4 / 9)
    close(yn132(4), 2.8125)
    close(xn132(20), 1.05)
    close(yn132(20), 2.1525)
  })
})

describe('UC06 ch13 — f13-2 glued function', () => {
  it('values and derivatives', () => {
    close(g132(0), 1)
    close(g132(-1.5), 3.25)
    close(g132(1.5), 1.802776, 1e-6)
    close(dg132(-1.5), -3)
    close(dg132(1.5), 0.83205, 1e-5)
    close(dg132(0), 0)
    expect(sample132(g132, -1.5, 0).length).toBe(400)
  })
  it('one-sided slopes of f′ at 0 are 2 and 1', () => {
    close(dg132(-1e-6) / -1e-6, 2, 1e-5)
    close(dg132(1e-6) / 1e-6, 1, 1e-5)
  })
})

describe('UC06 ch13 — i13-2 Taylor bound', () => {
  it('reference values R = 2, n = 5', () => {
    close(bound132(2, 5), 0.656805, 1e-6)
    close(tail132(2, 5), 0.122389, 1e-6)
    close(bound132(2, 5) / tail132(2, 5), 5.3665, 1e-3)
    // The spec's "0.00910166" is not E_5(−2): P_5(−2) = 1/15 exactly, so |e^−2 − 1/15| = 0.0686686 (checked by hand).
    close(err132(-2, 5), Math.exp(-2) - 1 / 15, 1e-12)
    close(err132(-2, 5), 0.0686686, 1e-7)
  })
  it('smallest n with bound < 1e-6', () => {
    expect(n6of132(1)).toBe(9)
    expect(n6of132(2)).toBe(14)
    close(bound132(1, 9), 7.4909e-7, 1e-10)
    close(tail132(1, 9), 3.0289e-7, 1e-10)
  })
  it('bound dominates, ratio within [1, e^R], corner cases', () => {
    for (const R of [0.5, 2, 5]) {
      for (const n of [0, 3, 10, 20]) {
        const r = bound132(R, n) / tail132(R, n)
        expect(r).toBeGreaterThanOrEqual(1)
        expect(r).toBeLessThanOrEqual(Math.exp(R) * (1 + 1e-9))
        for (const p of curve132(R, n, 41)) expect(p[1]).toBeLessThanOrEqual(bound132(R, n) * (1 + 1e-9))
      }
    }
    close(bound132(5, 0), 742.07, 0.01)
    expect(err132(0, 5)).toBe(0)
    expect(curve132(2, 5)).toHaveLength(801)
    expect(tail132(0.5, 20)).toBeLessThan(1e-14)
  })
  it('formatting', () => {
    expect(fmt132(0.656805)).toBe('0.656805')
    expect(fmt132(7.4909e-7)).toBe('7.4909e−7')
    expect(fmt132(0.00910166)).toBe('0.00910166')
    expect(fmt132(0)).toBe('0')
  })
})

describe('UC06 ch13 — f13-3 x log x', () => {
  it('values', () => {
    close(g133(1 / Math.E), -1 / Math.E)
    expect(g133(0)).toBe(0)
    close(I133(1), 0)
    close(I133(0.5), -0.100857, 1e-6)
    close(I133(0.1), -0.235987, 1e-6)
    close(I133(0.01), -0.249745, 1e-6)
    close(I133(0.001), -0.249996, 1e-6)
    expect(I133(0)).toBe(-0.25)
  })
})

describe('UC06 ch13 — f13-4 translates', () => {
  it('gap functions', () => {
    close(Gsq134(0.4), 0.2)
    close(Gsq134(-0.6), -0.2)
    close(Gsq134(10), 4.04)
    close(Gsq134(-10), -3.96)
    let m = 0
    for (let i = 0; i <= 2000; i++) m = Math.max(m, Math.abs(Gsin134(-10 + (20 * i) / 2000)))
    expect(m).toBeLessThanOrEqual(2 * Math.sin(0.1) + 1e-12)
    close(m, 0.199667, 1e-4)
  })
})
