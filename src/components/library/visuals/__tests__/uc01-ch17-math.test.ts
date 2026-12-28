import { describe, expect, it } from 'vitest'
import {
  applyHouseMap,
  BASIS_PRESETS,
  block2DApprox,
  block8,
  changeOfBasis,
  dot,
  haar2D,
  haarApprox,
  haarProjectionCoefficients,
  haarVectors,
  HOUSE,
  HOUSE_MAPS,
  PIXELS8,
  pixelApprox,
  signalApprox,
  SIGNAL_ENERGY,
  sqLen,
  tieAtCut,
} from '../uc01/math-ch17'

const close = (a: number, b: number, d = 3) => expect(a).toBeCloseTo(b, d)

describe('f17-1 house maps', () => {
  const tip = HOUSE[3]
  it('roof tip images', () => {
    const [flip, rot, proj, shift] = HOUSE_MAPS.map((m) => applyHouseMap(m, tip))
    expect(flip).toEqual([1, -2.5])
    close(rot[0], -1.061)
    close(rot[1], 2.475)
    close(proj[0], 1.75)
    close(proj[1], 1.75)
    expect(shift).toEqual([3, 3.5])
  })
  it('other vertices', () => {
    const rot = HOUSE_MAPS[1]
    const a = applyHouseMap(rot, [2, 0])
    close(a[0], 1.414)
    close(a[1], 1.414)
    expect(applyHouseMap(HOUSE_MAPS[2], [2, 0])).toEqual([1, 1])
    expect(applyHouseMap(HOUSE_MAPS[2], [2, 1.5])).toEqual([1.75, 1.75])
    expect(applyHouseMap(HOUSE_MAPS[3], [0, 0])).toEqual([2, 1])
    for (const m of HOUSE_MAPS.slice(0, 3)) expect(applyHouseMap(m, [0, 0])).toEqual([0, 0])
  })
})

describe('i17-1 change of basis', () => {
  const P1 = BASIS_PRESETS[0]
  it('standard basis, preset P1', () => {
    const r = changeOfBasis(P1.A, [[1, 0], [0, 1]])
    expect(r.B).toEqual([[1, 2], [3, 0]])
    expect(r.traceB).toBe(1)
    close(r.detB!, -6)
    expect(r.c).toEqual([3, 1])
    expect(r.Bc).toEqual([5, 9])
    expect(r.Ax).toEqual([5, 9])
  })
  it('eigenvector basis, preset P1', () => {
    const r = changeOfBasis(P1.A, P1.eigM!)
    close(r.detM, -5)
    close(r.B![0][0], 3)
    close(r.B![0][1], 0)
    close(r.B![1][0], 0)
    close(r.B![1][1], -2)
    close(r.traceB!, 1)
    close(r.detB!, -6)
    close(r.c![0], 2.2)
    close(r.c![1], 0.4)
    close(r.Bc![0], 6.6)
    close(r.Bc![1], -0.8)
    close(r.MBc![0], 5)
    close(r.MBc![1], 9)
  })
  it('P2 and P3 eigenvector bases', () => {
    const b2 = changeOfBasis(BASIS_PRESETS[1].A, BASIS_PRESETS[1].eigM!)
    close(b2.B![0][0], 1)
    close(b2.B![1][1], 0)
    close(b2.B![0][1], 0)
    const b3 = changeOfBasis(BASIS_PRESETS[2].A, BASIS_PRESETS[2].eigM!)
    close(b3.B![0][0], 1)
    close(b3.B![1][1], -1)
    expect(BASIS_PRESETS[3].eigM).toBeNull()
  })
  it('f17-2 projection: eigenvector coordinates of x and Px', () => {
    const r = changeOfBasis(BASIS_PRESETS[1].A, [[1, 1], [1, -1]])
    close(r.c![0], 2)
    close(r.c![1], 1)
    close(r.Bc![0], 2)
    close(r.Bc![1], 0)
    close(r.Ax[0], 2)
    close(r.Ax[1], 2)
  })
  it('parallel columns: no basis, no division by zero', () => {
    const r = changeOfBasis(P1.A, [[1, 2], [1, 2]])
    expect(r.degenerate).toBe(true)
    expect(r.B).toBeNull()
    const near = changeOfBasis(P1.A, [[1, 1.005], [1, 1]])
    expect(near.degenerate).toBe(true)
  })
})

describe('Haar basis', () => {
  it('R⁸ vectors and squared lengths', () => {
    const H = haarVectors(8)
    expect(H[1]).toEqual([1, 1, 1, 1, -1, -1, -1, -1])
    expect(H[2]).toEqual([1, 1, -1, -1, 0, 0, 0, 0])
    expect(H[3]).toEqual([0, 0, 0, 0, 1, 1, -1, -1])
    expect(H[4]).toEqual([1, -1, 0, 0, 0, 0, 0, 0])
    expect(H[7]).toEqual([0, 0, 0, 0, 0, 0, 1, -1])
    expect(H.map(sqLen)).toEqual([8, 8, 4, 4, 2, 2, 2, 2])
  })
  it('all 28 pairs are orthogonal; checks h2·h3, h5·h6, h1·h8', () => {
    const H = haarVectors(8)
    let pairs = 0
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { expect(dot(H[i], H[j])).toBe(0); pairs++ }
    expect(pairs).toBe(28)
    expect(haarVectors(16)).toHaveLength(16)
  })
})

describe('f17-4 eight pixels across an edge', () => {
  it('energy and Haar projection coefficients', () => {
    expect(sqLen(PIXELS8)).toBe(181802)
    const c = haarProjectionCoefficients(PIXELS8)
    close(c[0], 142)
    close(c[1], -50.5)
  })
  it('Haar 2 and 4 coefficients, pixels 2', () => {
    const h2 = haarApprox(PIXELS8, 2)
    h2.recon.forEach((v, i) => close(v, i < 4 ? 91.5 : 192.5, 9))
    close(h2.sqError, 88, 6)
    close(h2.relError, 0.022, 3)
    const h4 = haarApprox(PIXELS8, 4)
    ;[89, 89, 94, 94, 189, 189, 196, 196].forEach((v, i) => close(h4.recon[i], v, 9))
    close(h4.sqError, 14, 6)
    close(h4.relError, 0.009, 3)
    const px = pixelApprox(PIXELS8, 2)
    expect(px.recon).toEqual([0, 0, 0, 0, 0, 0, 195, 197])
    close(px.sqError, 104968, 4)
    close(px.relError, 0.76, 2)
  })
})

describe('i17-2 signal with a jump', () => {
  it('energy and default Haar k = 4', () => {
    expect(SIGNAL_ENERGY).toBe(331489)
    const r = signalApprox(4, 'haar')
    expect(r.keptIdx.map((i) => i + 1)).toEqual([1, 2, 4, 7])
    close(r.sqError, 288.75, 6)
    close(r.relError, 0.0295, 4)
    close(r.energyKept, 99.913, 3)
    expect(r.ratio).toBe(4)
    const expected = [98.5, 98.5, 98.5, 98.5, 98.5, 98.5, 98.5, 98.5, 110, 110, 191, 191, 197.75, 197.75, 197.75, 197.75]
    expected.forEach((v, i) => close(r.recon[i], v, 9))
  })
  it('other Haar k values and pixel k = 4', () => {
    const rel = (k: number) => signalApprox(k, 'haar').relError
    close(rel(1), 0.3212, 4)
    close(rel(2), 0.1848, 4)
    close(rel(3), 0.1198, 4)
    close(rel(8), 0.0075, 4)
    expect(signalApprox(16, 'haar').relError).toBeLessThan(1e-12)
    const px = signalApprox(4, 'pixels')
    close(px.sqError, 175042, 4)
    close(px.relError, 0.7267, 4)
    expect(signalApprox(16, 'pixels').sqError).toBe(0)
    expect(signalApprox(16, 'haar').exact).toBe(true)
  })
  it('tie detection', () => {
    expect(tieAtCut([3, -3, 1], 1)).toBe(true)
    expect(tieAtCut([3, 2, 1], 1)).toBe(false)
    expect(tieAtCut([3, 2, 1], 3)).toBe(false)
  })
})

describe('f17-5 8×8 block', () => {
  const X = block8()
  it('coefficient array', () => {
    const C = haar2D(X)
    close(C[0][0], 1048, 6)
    close(C[0][1], -480, 6) // spec lists |C|; h2 = left − right, so the sign is negative
    close(Math.abs(C[1][0]), 96, 6)
    close(Math.abs(C[2][0]), 33.941, 3)
    close(Math.abs(C[3][0]), 33.941, 3)
    for (const i of [4, 5, 6, 7]) close(Math.abs(C[i][0]), 12, 6)
    expect(C.flat().filter((v) => Math.abs(v) > 1e-6)).toHaveLength(9)
    expect(X[0][0]).toBe(50)
    expect(X[7][7]).toBe(212)
  })
  it('k = 1, 2, 3, 5, 9', () => {
    const r1 = block2DApprox(X, 1)
    close(r1.recon[3][3], 131, 6)
    close(r1.sqError, 242496, 3)
    close(r1.relError, 0.425, 3)
    close(r1.maxPixelError, 81, 6)
    const r2 = block2DApprox(X, 2)
    close(r2.recon[0][0], 71, 6)
    close(r2.recon[0][7], 191, 6)
    close(r2.sqError, 12096, 3)
    close(r2.relError, 0.095, 3)
    close(r2.maxPixelError, 21, 6)
    const r3 = block2DApprox(X, 3)
    close(r3.sqError, 2880, 3)
    close(r3.relError, 0.046, 3)
    const r5 = block2DApprox(X, 5)
    close(r5.sqError, 576, 3)
    close(r5.relError, 0.021, 3)
    const r9 = block2DApprox(X, 9)
    expect(r9.sqError).toBeLessThan(1e-9)
    expect(r9.kept).toHaveLength(9)
  })
})
