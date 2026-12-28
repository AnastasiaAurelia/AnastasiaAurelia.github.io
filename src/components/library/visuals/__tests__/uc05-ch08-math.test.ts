import { describe, expect, it } from 'vitest'
import { f81P, F81_MARKS, f82Gain, f82PeakW, f82Phase, f83Resonant, f83Xp, f84EnvFactor, f84OmegaD, f84Sol, f85In, f85Xa, f85Xb, f85Xp, F85_AMP, gainOf, I81_DEFAULT, I82_DEFAULT, i81Info, i81Window, i82Model, niceCeil, phaseLag, pOf, sigText } from '../uc05/math-ch08'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC05 ch8 — f8-1 p(iω) for m = 1, b = 1, k = 2', () => {
  it('the marked points lie on Re = 2 − Im²; ω = 1: |p| = √2, φ = π/4; ω = 2: |p| = 2√2, φ = 3π/4', () => {
    const pts = F81_MARKS.map((m) => f81P(m.w))
    expect(pts[0]).toEqual([2, 0])
    close(pts[1][0], 1)
    close(pts[1][1], 1)
    close(pts[2][0], 0)
    close(pts[2][1], 1.4142, 5e-5)
    expect(pts[3]).toEqual([-2, 2])
    expect(pts[4]).toEqual([-7, 3])
    for (const [re, im] of pts) close(re, 2 - im * im)
    close(Math.hypot(...f81P(1)), Math.SQRT2)
    close(phaseLag(1, 1, 2, 1), Math.PI / 4)
    close(Math.hypot(...f81P(2)), 2.8284, 5e-5)
    close(phaseLag(1, 1, 2, 2), (3 * Math.PI) / 4)
    close(phaseLag(1, 1, 2, Math.SQRT2), Math.PI / 2)
    for (let w = 0.01; w <= 3; w += 0.01) expect(Math.hypot(...f81P(w))).toBeGreaterThan(0)
  })
})

describe('UC05 ch8 — f8-2 gain and phase for m = 1, k = 4', () => {
  it('g(0) = 0.25, φ(0) = 0; at ω = 2: g = 1/(2b) and φ = π/2 for every b', () => {
    for (const [b, g] of [[0.4, 1.25], [1, 0.5], [2, 0.25], [4, 0.125]] as const) {
      close(f82Gain(b, 0), 0.25)
      close(f82Phase(b, 0), 0)
      close(f82Gain(b, 2), g)
      close(f82Phase(b, 2), Math.PI / 2)
    }
  })
  it('b = 0.4: the peak is near 1.256 at ω = 1.980 (inside the 0…1.4 range); damping always lowers the gain', () => {
    const w = f82PeakW(0.4) as number
    close(w, 1.98, 5e-4)
    close(f82Gain(0.4, w), 1.256, 1e-3)
    expect(f82Gain(0.4, w)).toBeLessThan(1.4)
    expect(f82PeakW(4)).toBeNull()
    for (let x = 0.05; x <= 4; x += 0.05) {
      expect(f82Gain(1, x)).toBeLessThan(f82Gain(0.4, x))
      expect(f82Gain(2, x)).toBeLessThan(f82Gain(1, x))
    }
  })
  it('phase lag is raised by damping below ω0 and lowered above', () => {
    expect(f82Phase(2, 1)).toBeGreaterThan(f82Phase(0.4, 1))
    expect(f82Phase(2, 3)).toBeLessThan(f82Phase(0.4, 3))
  })
})

describe('UC05 ch8 — f8-3 resonance', () => {
  it('amplitudes 0.2, 0.4444, 2.4390 with negative sign above ω0; resonant envelope t/4 reaches 2.5 at t = 10', () => {
    close(f83Xp(3, 0), -0.2)
    close(f83Xp(2.5, 0), -0.4444, 5e-5)
    close(f83Xp(2.1, 0), -2.439, 5e-4)
    close(f83Resonant(Math.PI / 4), Math.PI / 16)
    expect(Math.abs(f83Resonant(10 - 1e-9))).toBeLessThanOrEqual(2.5)
  })
  it('the resonant solution satisfies x″ + 4x = cos 2t (finite differences)', () => {
    for (const t of [0.7, 3, 8]) {
      const h = 1e-4
      const xdd = (f83Resonant(t + h) - 2 * f83Resonant(t) + f83Resonant(t - h)) / (h * h)
      close(xdd + 4 * f83Resonant(t), Math.cos(2 * t), 1e-4)
    }
  })
})

describe('UC05 ch8 — f8-4 stability', () => {
  it('roots 0.5 ± 1.9365i, ±2i, −0.5 ± 1.9365i; b = 0 gives cos 2t; the amplitude at t = 6 for b = −1 is of order 20', () => {
    close(f84OmegaD(1), 1.9365, 5e-5)
    close(f84OmegaD(-1), 1.9365, 5e-5)
    for (const t of [0, 1, 2.5]) close(f84Sol(0).x(t), Math.cos(2 * t))
    const env = (b: number, t: number) => Math.exp((-b * t) / 2) * f84EnvFactor(b)
    expect(Math.abs(f84Sol(-1).x(6))).toBeLessThan(25)
    expect(env(-1, 6)).toBeGreaterThan(Math.abs(f84Sol(-1).x(6)) - 1e-9)
    expect(env(-1, 6)).toBeGreaterThan(15)
    expect(env(-1, 6)).toBeLessThan(25)
    for (let t = 0; t <= 6; t += 0.1) expect(Math.abs(f84Sol(1).x(t))).toBeLessThanOrEqual(env(1, t) + 1e-12)
  })
})

describe('UC05 ch8 — f8-5 transients merge into the steady state', () => {
  it('start values, amplitude 1.2127, and the ODE residual of each curve', () => {
    close(f85Xa(0), 0)
    close(f85Xb(0), 3)
    close(F85_AMP, 1.2127, 5e-5)
    const h = 1e-4
    const d = (f: (t: number) => number, t: number) => (f(t + h) - f(t - h)) / (2 * h)
    close(d(f85Xa, 0), 0, 1e-6)
    close(d(f85Xb, 0), -2, 1e-6)
    for (const f of [f85Xp, f85Xa, f85Xb]) {
      for (const t of [0.4, 2, 6]) {
        const xdd = (f(t + h) - 2 * f(t) + f(t - h)) / (h * h)
        close(xdd + 2 * d(f, t) + 5 * f(t), f85In(t), 2e-4)
      }
    }
    expect(Math.abs(f85Xa(5) - f85Xp(5))).toBeLessThanOrEqual(Math.exp(-5) * Math.hypot(5 / 17, 45 / 34) + 1e-12)
    expect(Math.exp(-5).toFixed(4)).toBe('0.0067')
  })
})

describe('UC05 ch8 — i8-1', () => {
  it('defaults: p = 1.75 + 1.50i, |p| = 2.3049, g = 0.4339, φ = 0.7086 (40.6°), lag 0.4724, ω0 = 2', () => {
    const i = i81Info(I81_DEFAULT)
    close(i.re, 1.75)
    close(i.im, 1.5)
    close(i.mag, 2.3049, 5e-5)
    close(i.gain as number, 0.4339, 5e-5)
    close(i.phi as number, 0.7086, 5e-5)
    close(i.deg as number, 40.6, 0.05)
    close(i.timeLag as number, 0.4724, 5e-5)
    close(i.omega0, 2)
    expect(i.stable).toBe(true)
    close(gainOf(1, 1, 4, 1.5) as number, 0.4339, 5e-5)
    expect(pOf(1, 1, 4, 1.5)).toEqual([1.75, 1.5])
  })
  it('undamped resonance has no gain or phase; undamped off resonance has φ = 0 or π; ω = 0 has no time lag', () => {
    const r = i81Info({ m: 1, b: 0, k: 4, w: 2 })
    expect(r.resonance).toBe(true)
    expect(r.gain).toBeNull()
    expect(r.phi).toBeNull()
    expect(r.stable).toBe(false)
    close(i81Info({ m: 1, b: 0, k: 4, w: 1 }).phi as number, 0)
    close(i81Info({ m: 1, b: 0, k: 4, w: 3 }).phi as number, Math.PI)
    const z = i81Info({ ...I81_DEFAULT, w: 0 })
    expect(z.timeLag).toBeNull()
    close(z.phi as number, 0)
  })
  it('damping lowers the gain everywhere; the window contains the origin and the current point', () => {
    for (let w = 0.1; w <= 6; w += 0.3) expect(i81Info({ m: 1, b: 2, k: 4, w }).gain as number).toBeLessThan(i81Info({ m: 1, b: 1, k: 4, w }).gain as number)
    for (const s of [I81_DEFAULT, { m: 5, b: 6, k: 20, w: 6 }, { m: 0.1, b: 0, k: 0.5, w: 0 }]) {
      const { x, y } = i81Window(s)
      const [re, im] = pOf(s.m, s.b, s.k, s.w)
      expect(x[0]).toBeLessThan(0)
      expect(x[1]).toBeGreaterThan(Math.max(0, re))
      expect(y[1]).toBeGreaterThan(im)
      expect(y[0]).toBeLessThan(0)
    }
    expect(i81Window(I81_DEFAULT)).toEqual({ x: [-20, 20], y: [-2, 14] })
    expect(sigText(1.75)).toBe('1.75')
    expect(sigText(1.5)).toBe('1.50')
    expect(sigText(-0.03456)).toBe('−0.03456')
    expect(sigText(123.456)).toBe('123.46')
    expect(niceCeil(5.2)).toBe(10)
    expect(niceCeil(1.5)).toBe(2)
  })
})

describe('UC05 ch8 — i8-2 steady state and transient', () => {
  it('defaults: roots −1 ± 2i, gain 0.2425, amplitude 1.2127, φ = 1.3258, x_p(0) = 0.2941, 1% time 4.605', () => {
    const m = i82Model(I82_DEFAULT)
    expect(m.roots.kind).toBe('complex')
    if (m.roots.kind === 'complex') {
      close(m.roots.re, -1)
      close(m.roots.im, 2)
    }
    expect(m.stable).toBe(true)
    close(m.gain as number, 0.2425, 5e-5)
    close(m.amp as number, 1.2127, 5e-5)
    close(m.phi as number, 1.3258, 5e-5)
    close(m.xp0 as number, 5 / 17)
    close(m.p, 1)
    close(m.t1pct as number, 4.605, 5e-4)
    close(m.x(0), 0)
  })
  it('matches the f8-5 transients: x(0) = 3, x′(0) = −2 with B = 5, ω = 2', () => {
    const m = i82Model({ ...I82_DEFAULT, x0: 3, v0: -2 })
    for (const t of [0, 1, 3, 7]) close(m.x(t), f85Xb(t))
    for (const t of [0, 1, 3, 7]) close(i82Model(I82_DEFAULT).x(t), f85Xa(t))
  })
  it('total = steady + transient; the steady state does not depend on the start; the transient decays when b > 0', () => {
    const a = i82Model(I82_DEFAULT)
    const b = i82Model({ ...I82_DEFAULT, x0: 4, v0: -3 })
    for (const t of [0, 2, 9]) {
      close(a.x(t), a.xp(t) + a.xh(t))
      close(a.xp(t), b.xp(t))
    }
    expect(Math.abs(b.xh(20))).toBeLessThan(1e-6)
  })
  it('resonance (b = 0, ω = √(k/m)): x_p = B t sin(ωt)/(2mω), start data still met; b = 0 elsewhere and b < 0 are worded states', () => {
    const r = i82Model({ m: 1, b: 0, k: 4, B: 5, w: 2, x0: 1, v0: 0 })
    expect(r.resonance).toBe(true)
    expect(r.gain).toBeNull()
    close(r.xp(1.3), (5 * 1.3 * Math.sin(2.6)) / 4)
    close(r.x(0), 1)
    const h = 1e-5
    close((r.x(h) - r.x(-h)) / (2 * h), 0, 1e-6)
    const u = i82Model({ ...I82_DEFAULT, b: 0 })
    expect(u.undamped && !u.resonance).toBe(true)
    expect(u.t1pct).toBeNull()
    const n = i82Model({ ...I82_DEFAULT, b: -1 })
    expect(n.unstable).toBe(true)
    expect(n.stable).toBe(false)
    expect(n.t1pct).toBeNull()
    const near = i82Model({ m: 0.2, b: 1e-17, k: 5, B: 5, w: 5, x0: 0, v0: 0 })
    expect(near.resonance).toBe(true)
  })
  it('repeated roots use (c1 + c2 t)e^(rt) and stay finite', () => {
    const c = i82Model({ m: 1, b: 2, k: 1, B: 5, w: 2, x0: 1, v0: 0 })
    expect(c.roots.kind).toBe('double')
    for (let t = 0; t <= 20; t += 1) expect(Number.isFinite(c.x(t))).toBe(true)
    close(c.x(0), 1)
  })
  it('the full solution satisfies the ODE', () => {
    const s = { m: 1.5, b: 2.4, k: 7, B: 3, w: 1.7, x0: -2, v0: 1 }
    const mod = i82Model(s)
    for (const t of [0.5, 3, 11]) {
      const h = 1e-4
      const xdd = (mod.x(t + h) - 2 * mod.x(t) + mod.x(t - h)) / (h * h)
      const xd = (mod.x(t + h) - mod.x(t - h)) / (2 * h)
      close(s.m * xdd + s.b * xd + s.k * mod.x(t), mod.input(t), 3e-4)
    }
  })
})
