/**
 * UC04 chapter 16 — pure mathematics for f16-1 … f16-5, i16-1 and i16-2 (triple integrals: cylindrical and spherical
 * coordinates, the curved box ρ² sin φ dρ dφ dθ, caps of a ball, limits from sections, gravity of a solid).
 * Angles in the interactives are entered in degrees and converted here.
 */

const RAD = Math.PI / 180

/* ───────── f16-1: the solid between two paraboloids ───────── */

export const F161 = {
  /** Radius of the meeting circle x² + y² = 2. */
  rim: Math.SQRT2,
  rimHeight: 2,
  volume: 4 * Math.PI,
  /** The sample vertical line over (0.8, 0.6). */
  sample: { x: 0.8, y: 0.6, r: 1, zLow: 1, zHigh: 3 },
  /** Angles of the four dashed drop lines from the meeting circle. */
  dropAngles: [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2],
} as const

export const lowerBowl = (r: number) => r * r
export const upperBowl = (r: number) => 4 - r * r
/** Height of the solid over the point at distance r from the axis: (4 − r²) − r² = 4 − 2r². */
export const bowlHeight = (r: number) => 4 - 2 * r * r

/** Midpoint-rule volume ∫₀^{2π}∫₀^{√2} (4 − 2r²) r dr dθ (parity check against 4π). */
export function bowlVolumeNumeric(n = 4000): number {
  let s = 0
  const h = Math.SQRT2 / n
  for (let i = 0; i < n; i++) {
    const r = (i + 0.5) * h
    s += bowlHeight(r) * r * h
  }
  return 2 * Math.PI * s
}

/* ───────── f16-2: cylindrical coordinates, hemisphere strip ───────── */

export const F162 = {
  r: 2,
  theta: Math.PI / 3,
  z: 1.5,
  /** (x, y, z) = (1, √3, 1.5). */
  point: [2 * Math.cos(Math.PI / 3), 2 * Math.sin(Math.PI / 3), 1.5] as [number, number, number],
  R: 3,
  stripR: 1.8,
} as const
/** Top of the hemisphere of radius R over distance r from the axis: √(R² − r²). */
export const hemisphereTop = (R: number, r: number) => Math.sqrt(R * R - r * r)

/* ───────── f16-3: spherical coordinates of (1, 1, √2) ───────── */

export const F163 = { rho: 2, phi: Math.PI / 4, theta: Math.PI / 4 } as const
export function sphericalPointFacts(rho: number, phi: number, theta: number) {
  const r = rho * Math.sin(phi)
  return { x: r * Math.cos(theta), y: r * Math.sin(theta), z: rho * Math.cos(phi), r }
}

/* ───────── i16-1: how big is a curved box? ───────── */

export interface CellInput {
  rho0: number
  phi0Deg: number
  dRho: number
  dPhiDeg: number
  dThetaDeg: number
}
export const I161_DEFAULT: CellInput = { rho0: 2, phi0Deg: 60, dRho: 0.5, dPhiDeg: 10, dThetaDeg: 10 }
export const I161_LIMITS = {
  rho0: { min: 0.5, max: 3, step: 0.1 },
  phi0: { min: 5, max: 175, step: 1 },
  dRho: { min: 0.05, max: 1, step: 0.05 },
  dPhi: { min: 1, max: 40, step: 1 },
  dTheta: { min: 1, max: 40, step: 1 },
} as const

export interface CellFacts {
  /** Δφ actually used (degrees): never lets φ₀ + Δφ pass 180°. */
  dPhiEffDeg: number
  clamped: boolean
  edges: { rho: number; phi: number; theta: number }
  vExact: number
  vEst: number
  /** V_est / V_exact, or null when the cell has no volume. */
  ratio: number | null
  /** (V_est − V_exact)/V_exact in percent, or null when the cell has no volume. */
  relErrPct: number | null
  state: 'normal' | 'no-volume'
  /** φ₀ within 10° of a pole: the corner chosen matters. */
  nearPole: boolean
}

/** Exact volume of the cell ρ₀ ≤ ρ ≤ ρ₀ + Δρ, φ₀ ≤ φ ≤ φ₀ + Δφ, 0 ≤ θ ≤ Δθ, and the ρ₀² sin φ₀ Δρ Δφ Δθ estimate. */
export function cellFacts(inp: CellInput): CellFacts {
  const dPhiEffDeg = Math.min(inp.dPhiDeg, 180 - inp.phi0Deg)
  const clamped = dPhiEffDeg < inp.dPhiDeg - 1e-12
  const p0 = inp.phi0Deg * RAD
  const dp = dPhiEffDeg * RAD
  const dt = inp.dThetaDeg * RAD
  const rho1 = inp.rho0 + inp.dRho
  const vExact = ((rho1 ** 3 - inp.rho0 ** 3) / 3) * (Math.cos(p0) - Math.cos(p0 + dp)) * dt
  const vEst = inp.rho0 ** 2 * Math.sin(p0) * inp.dRho * dp * dt
  const noVol = !(Math.abs(vExact) > 1e-15)
  return {
    dPhiEffDeg,
    clamped,
    edges: { rho: inp.dRho, phi: inp.rho0 * dp, theta: inp.rho0 * Math.sin(p0) * dt },
    vExact,
    vEst,
    ratio: noVol ? null : vEst / vExact,
    relErrPct: noVol ? null : (vEst / vExact - 1) * 100,
    state: noVol ? 'no-volume' : 'normal',
    nearPole: inp.phi0Deg <= 10 || inp.phi0Deg >= 170,
  }
}

/** "Shrink all increments by 2": halves Δρ, Δφ, Δθ, never below the slider minima. */
export function shrinkIncrements(inp: CellInput): CellInput {
  return {
    ...inp,
    dRho: Math.max(I161_LIMITS.dRho.min, inp.dRho / 2),
    dPhiDeg: Math.max(I161_LIMITS.dPhi.min, inp.dPhiDeg / 2),
    dThetaDeg: Math.max(I161_LIMITS.dTheta.min, inp.dThetaDeg / 2),
  }
}

/* ───────── i16-2: a ray through the cap of the unit ball ───────── */

export const I162_DEFAULT = { c: 0.71, phiDeg: 30 } as const
export const I162_LIMITS = { c: { min: 0, max: 0.95, step: 0.01 }, phi: { min: 0, max: 90, step: 1 } } as const
export const SQRT_HALF = Math.SQRT1_2

/** Volume of the cap of the unit ball above z = c: π (1 − c)² (2 + c) / 3. */
export const capVolume = (c: number) => (Math.PI * (1 - c) ** 2 * (2 + c)) / 3

export interface CapFacts {
  rimDeg: number
  state: 'hits' | 'misses' | 'grazes'
  /** Entry ρ = c / cos φ (null when the ray misses the cap). */
  entry: number | null
  exit: 1
  /** Length of the ray inside the solid, 1 − c / cos φ (0 when grazing, null when it misses). */
  length: number | null
  volume: number
}

export function capFacts(c: number, phiDeg: number): CapFacts {
  const rimDeg = Math.acos(c) / RAD
  const volume = capVolume(c)
  if (Math.abs(phiDeg - rimDeg) < 1e-6) return { rimDeg, state: 'grazes', entry: 1, exit: 1, length: 0, volume }
  if (phiDeg > rimDeg) return { rimDeg, state: 'misses', entry: null, exit: 1, length: null, volume }
  const entry = c / Math.cos(phiDeg * RAD)
  return { rimDeg, state: 'hits', entry, exit: 1, length: 1 - entry, volume }
}

/** Numeric spherical integral of the cap volume (parity check): ∫₀^{2π}∫₀^{arccos c}∫_{c sec φ}^{1} ρ² sin φ dρ dφ dθ. */
export function capVolumeNumeric(c: number, n = 4000): number {
  const rim = Math.acos(c)
  const h = rim / n
  let s = 0
  for (let i = 0; i < n; i++) {
    const p = (i + 0.5) * h
    const lo = c / Math.cos(p)
    s += ((1 - lo ** 3) / 3) * Math.sin(p) * h
  }
  return 2 * Math.PI * s
}

/* ───────── f16-4: two cross-sections that set the limits ───────── */

const sec = (a: number) => 1 / Math.cos(a)
export const F164 = {
  /** Panel (a): sphere ρ = 2 cos φ cut by the plane z = 1. */
  a: {
    centre: [0, 1] as [number, number],
    radius: 1,
    planeZ: 1,
    rayPhi: Math.PI / 6,
    entryRho: sec(Math.PI / 6),
    exitRho: 2 * Math.cos(Math.PI / 6),
    rimPhi: Math.PI / 4,
    rimRho: Math.SQRT2,
  },
  /** Panel (b): the cap of Worked example 16.8. */
  b: {
    radius: 1,
    planeZ: SQRT_HALF,
    rayPhi: Math.PI / 6,
    entryRho: SQRT_HALF / Math.cos(Math.PI / 6),
    exitRho: 1,
    rimPhi: Math.PI / 4,
  },
} as const
/** Point (r, z) at distance ρ along the ray at angle φ from the vertical axis. */
export const rz = (rho: number, phi: number): [number, number] => [rho * Math.sin(phi), rho * Math.cos(phi)]

/* ───────── f16-5: gravity of a solid on a unit mass ───────── */

export const F165 = {
  /** Worked example 16.15 with a = 1: the part of the ball of radius √2 above z = 1. */
  ballRadius: Math.SQRT2,
  planeZ: 1,
  rimR: 1,
  /** Piece P1 at (r, z) = (0.5, 1.5). */
  piece: [0.5, 1.5] as [number, number],
  /** Drawn pull length 1/ρ² (= 0.4) in plot units. */
  pullLength: 0.4,
  ringR: 0.5,
  ringTheta: (35 * Math.PI) / 180,
}
export function pullFacts(r: number, z: number) {
  const rho = Math.hypot(r, z)
  const phi = Math.atan2(r, z)
  const len = 1 / (rho * rho)
  return { rho, phiDeg: phi / RAD, cosPhi: z / rho, len, vertical: len * Math.cos(phi), horizontal: len * Math.sin(phi) }
}
