import { describe, expect, it } from 'vitest'
import {
  F131_B,
  F131_WORK,
  F132_LEVELS,
  F132_ROUTES,
  F133_CURVES,
  F134_PANELS,
  F134_PARTIALS,
  I131_DEFAULT,
  cleanZero,
  circulationOfSwirl,
  f131Field,
  f131WorkNumeric,
  f132LegWork,
  f132Potential,
  f133Arrow,
  f133ArrowLength,
  f134PartialsNumeric,
  i131Circulation,
  i131Curl,
  i131Prediction,
  i131Status,
  i131Window,
  i132Candidate,
  i132Compute,
  i132Legs,
  i132LegsNumeric,
  lattice,
  type PotentialFieldId,
} from '../uc04/math-ch13'

describe('f13-1: F = <y, x> = grad(xy)', () => {
  it('corner values and piece works', () => {
    expect(F131_B[0]).toBeCloseTo(0.866025, 6)
    expect(F131_B[1]).toBeCloseTo(0.5, 12)
    expect(F131_WORK[1]).toBeCloseTo(0.433013, 6)
    expect(F131_WORK.reduce((a, b) => a + b, 0)).toBeCloseTo(0, 12)
  })
  it('line integrals equal the changes of f = xy', () => {
    const w = f131WorkNumeric()
    expect(w[0]).toBeCloseTo(0, 9)
    expect(w[1]).toBeCloseTo(Math.sqrt(3) / 4, 9)
    expect(w[2]).toBeCloseTo(-Math.sqrt(3) / 4, 9)
    expect(f131Field(1, 1)).toEqual([1, 1])
  })
})

describe('f13-2: three routes, work 10', () => {
  it('potential values', () => {
    expect(f132Potential(1, 2)).toBe(10)
    expect(f132Potential(0, 2)).toBe(8)
    expect(F132_LEVELS).toEqual([2, 4, 6, 8, 10])
  })
  it('leg works match the numerical integrals', () => {
    for (const r of F132_ROUTES) {
      r.legs.forEach((w, i) => expect(f132LegWork(r.pts[i], r.pts[i + 1])).toBeCloseTo(w, 8))
      expect(r.legs.reduce((a, b) => a + b, 0)).toBeCloseTo(10, 12)
    }
  })
})

describe('f13-3: the swirl', () => {
  it('circulations 2π, 2π, 0', () => {
    for (const c of F133_CURVES) expect(circulationOfSwirl(c.centre, c.radius)).toBeCloseTo(c.circulation, 8)
  })
  it('arrow length 0.45/r capped at 0.45, no arrow at the origin', () => {
    expect(f133ArrowLength(0, 0)).toBeNull()
    expect(f133Arrow(0, 0)).toBeNull()
    expect(f133ArrowLength(1, 0)).toBeCloseTo(0.45, 12)
    expect(f133ArrowLength(3, 0)).toBeCloseTo(0.15, 12)
    expect(f133ArrowLength(0.5, 0)).toBe(0.45)
  })
})

describe('f13-4: curl values', () => {
  it('table matches the central differences', () => {
    for (const p of F134_PANELS) {
      const n = f134PartialsNumeric(p)
      expect(n.My).toBeCloseTo(F134_PARTIALS[p].My, 6)
      expect(n.Nx).toBeCloseTo(F134_PARTIALS[p].Nx, 6)
      expect(n.curl).toBeCloseTo(F134_PARTIALS[p].curl, 6)
    }
  })
})

describe('i13-1: circulation = (gamma − beta) π a²', () => {
  const f = { alpha: I131_DEFAULT.alpha, beta: I131_DEFAULT.beta, gamma: I131_DEFAULT.gamma, delta: I131_DEFAULT.delta }
  const c = { cx: 0, cy: 0, a: 1 }
  it('defaults', () => {
    expect(i131Curl(f)).toBe(2)
    expect(i131Circulation(f, c)).toBeCloseTo(6.283185, 5)
    expect(i131Prediction(f, c)).toBeCloseTo(6.283185, 5)
  })
  it('independent of alpha, delta and the centre', () => {
    const g = { alpha: 2.3, beta: 0.4, gamma: -1.7, delta: -2.6 }
    const k = { cx: 1.3, cy: -0.8, a: 2.2 }
    expect(i131Circulation(g, k)).toBeCloseTo(i131Prediction(g, k), 8)
    expect(i131Prediction(g, k)).toBeCloseTo(-2.1 * Math.PI * 2.2 * 2.2, 10)
  })
  it('gradient fields give no circulation; zero prints as 0, never −0', () => {
    const g = { alpha: 1, beta: 2, gamma: 2, delta: 3 }
    expect(Math.abs(i131Circulation(g, { cx: 1, cy: 1, a: 1.5 }))).toBeLessThan(1e-9)
    expect(Object.is(cleanZero(-1e-12), 0)).toBe(true)
    expect(cleanZero(-0.0004)).toBe(0)
  })
  it('status text', () => {
    expect(i131Status({ alpha: 1, beta: 2, gamma: 2, delta: 3 })).toBe('Curl is 0: F is a gradient field; potential f = 0.5 x² + 2 x y + 1.5 y²')
    expect(i131Status(f)).toBe('Curl is not 0: F is not a gradient field')
  })
  it('window rescales to 6 only when the circle leaves [−5, 5]', () => {
    expect(i131Window({ cx: 2, cy: 2, a: 3 })).toBe(5)
    expect(i131Window({ cx: 2, cy: 2, a: 3.5 })).toBe(6)
  })
})

describe('i13-2: broken-line potential', () => {
  const FIELDS: PotentialFieldId[] = ['A', 'B', 'C']
  it('field A at (1, 2): spec values', () => {
    const r = i132Compute('A', 1, 2)
    expect(r.legs.x[0]).toBeCloseTo(0.841471, 6)
    expect(r.legs.x[1]).toBeCloseTo(10, 12)
    expect(r.legs.y[0]).toBeCloseTo(8, 12)
    expect(r.legs.y[1]).toBeCloseTo(2.841471, 6)
    expect(r.totalX).toBeCloseTo(10.841471, 6)
    expect(r.difference).toBeCloseTo(0, 12)
    expect(r.grad[0]).toBeCloseTo(4.5403, 4)
    expect(r.grad[1]).toBeCloseTo(13, 12)
    expect(r.routesAgree).toBe(true)
    expect(r.gradientPasses).toBe(true)
  })
  it('field B at (2, 1) disagrees and fails the check', () => {
    const r = i132Compute('B', 2, 1)
    expect(r.legs.x).toEqual([0, 4])
    expect(r.legs.y).toEqual([0, 2])
    expect(r.difference).toBe(2)
    expect(r.grad).toEqual([4, 4])
    expect(r.F).toEqual([1, 4])
    expect(r.routesAgree).toBe(false)
    expect(r.gradientPasses).toBe(false)
  })
  it('field C at (1, 2): both routes e² + 2', () => {
    const r = i132Compute('C', 1, 2)
    expect(r.totalX).toBeCloseTo(9.389056, 6)
    expect(r.totalY).toBeCloseTo(9.389056, 6)
    expect(r.candidate).toBeCloseTo(Math.exp(2) + 2, 12)
  })
  it('origin: legs 0 and the gradient check values of the spec', () => {
    for (const f of FIELDS) {
      const r = i132Compute(f, 0, 0)
      expect(r.legs.x.every((v) => v === 0)).toBe(true)
    }
    expect(i132Compute('A', 0, 0).grad).toEqual([1, 0])
    expect(i132Compute('B', 0, 0).grad).toEqual([0, 0])
    expect(i132Compute('C', 0, 0).grad).toEqual([0, 1])
    expect(i132Compute('C', 0, 0).F).toEqual([0, 1])
    expect(i132Compute('B', 0, 0).gradientPasses).toBe(true)
  })
  it('closed-form legs equal Simpson integrals on a grid of endpoints', () => {
    for (const f of FIELDS) {
      for (const [x, y] of [[1, 2], [-2.5, 1.3], [0.7, -2.2], [3, 3], [-3, -3]]) {
        const a = i132Legs(f, x, y)
        const b = i132LegsNumeric(f, x, y)
        for (let i = 0; i < 2; i++) {
          expect(a.x[i]).toBeCloseTo(b.x[i], 6)
          expect(a.y[i]).toBeCloseTo(b.y[i], 6)
        }
      }
    }
  })
  it('gradient fields: the candidate gradient equals F everywhere; B is not', () => {
    for (const f of ['A', 'C'] as const) {
      for (const [x, y] of [[0.3, 0.9], [-1.2, 2.2], [2.5, -0.4]]) {
        const r = i132Compute(f, x, y)
        expect(r.routesAgree).toBe(true)
        expect(r.gradientPasses).toBe(true)
      }
    }
    expect(i132Compute('B', 1.5, 1.5).gradientPasses).toBe(false)
    expect(i132Candidate('B', 2, 1)).toBe(4)
  })
  it('lattice helper', () => {
    expect(lattice(-3, 3, 1)).toHaveLength(7)
    expect(lattice(-1.5, 1.5, 0.5)).toHaveLength(7)
  })
})
