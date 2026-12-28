/**
 * Pure 3-D helpers for library figures: an orthographic camera (MATLAB view(azimuth, elevation) convention),
 * surface and parametric meshes. Used by `Scene3D` in surface-kit.tsx and unit-tested in kit-3d-contour.test.ts.
 */

export type P3 = [number, number, number]

export interface View3 {
  /** Camera direction (unit vector from the origin towards the camera). */
  toCamera: P3
  /** Screen-right and screen-up unit vectors in world coordinates. */
  right: P3
  up: P3
  /** Screen coordinates (right, up) and depth (larger = nearer the camera). */
  project: (p: P3) => { x: number; y: number; depth: number }
}

const rad = (d: number) => (d * Math.PI) / 180
const dot = (a: P3, b: P3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

/**
 * Orthographic view. Azimuth is measured counter-clockwise (seen from above) from the camera sitting on the −y axis,
 * elevation upwards from the xy-plane, both in degrees (MATLAB's view(az, el)). z is always "up" on the screen.
 */
export function makeView(azimuthDeg: number, elevationDeg: number): View3 {
  const a = rad(azimuthDeg - 90)
  const e = rad(elevationDeg)
  const toCamera: P3 = [Math.cos(e) * Math.cos(a), Math.cos(e) * Math.sin(a), Math.sin(e)]
  const d: P3 = [-toCamera[0], -toCamera[1], -toCamera[2]]
  const r0 = cross(d, [0, 0, 1])
  const rn = Math.hypot(...r0)
  const right: P3 = [r0[0] / rn, r0[1] / rn, r0[2] / rn]
  const up = cross(right, d)
  return { toCamera, right, up, project: (p) => ({ x: dot(p, right), y: dot(p, up), depth: dot(p, toCamera) }) }
}

export interface Quad3 {
  pts: [P3, P3, P3, P3]
  /** Mean height of the quad (z), for shading. */
  z: number
  /** Optional per-quad series colour (overrides the scene's `quadSeries`), e.g. differently coloured faces of one solid. */
  series?: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'
  /** Optional per-quad fill opacity (overrides the scene's `quadOpacity`). */
  opacity?: number
  /** Fill with a diagonal hatch in the quad's series colour instead of a flat tint (e.g. negative volumes). */
  hatch?: boolean
}

/** Quads of the graph z = f(x, y) over x × y on an n × n grid of cells; quads touching a non-finite or out-of-[zMin, zMax] vertex are dropped. */
export function surfaceQuads(f: (x: number, y: number) => number, x: [number, number], y: [number, number], n: number, zClip: [number, number]): Quad3[] {
  const grid: (P3 | null)[][] = []
  for (let i = 0; i <= n; i++) {
    const row: (P3 | null)[] = []
    for (let j = 0; j <= n; j++) {
      const xv = x[0] + ((x[1] - x[0]) * i) / n
      const yv = y[0] + ((y[1] - y[0]) * j) / n
      const zv = f(xv, yv)
      // 1e-9 slack so a vertex exactly on the clip bound (e.g. f = 30.000000000000004) is kept.
      row.push(Number.isFinite(zv) && zv >= zClip[0] - 1e-9 && zv <= zClip[1] + 1e-9 ? [xv, yv, zv] : null)
    }
    grid.push(row)
  }
  const out: Quad3[] = []
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const a = grid[i][j]
      const b = grid[i + 1][j]
      const c = grid[i + 1][j + 1]
      const d = grid[i][j + 1]
      if (a && b && c && d) out.push({ pts: [a, b, c, d], z: (a[2] + b[2] + c[2] + d[2]) / 4 })
    }
  }
  return out
}

/** Quads of the parametric surface p(u, v) over u × v with nu × nv cells (all vertices must be finite). */
export function paramQuads(p: (u: number, v: number) => P3, u: [number, number], v: [number, number], nu: number, nv: number): Quad3[] {
  const grid: P3[][] = []
  for (let i = 0; i <= nu; i++) {
    const row: P3[] = []
    for (let j = 0; j <= nv; j++) row.push(p(u[0] + ((u[1] - u[0]) * i) / nu, v[0] + ((v[1] - v[0]) * j) / nv))
    grid.push(row)
  }
  const out: Quad3[] = []
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j < nv; j++) {
      const q: [P3, P3, P3, P3] = [grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]]
      if (q.every((pt) => pt.every(Number.isFinite))) out.push({ pts: q, z: (q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4 })
    }
  }
  return out
}

/** Points of the curve t ↦ (x(t), y(t), f(x(t), y(t))) with out-of-clip or non-finite points removed; returns separate runs. */
export function clippedCurve(f: (x: number, y: number) => number, dir: [number, number], tRange: [number, number], samples: number, zClip: [number, number]): P3[][] {
  const runs: P3[][] = []
  let cur: P3[] = []
  for (let i = 0; i <= samples; i++) {
    const t = tRange[0] + ((tRange[1] - tRange[0]) * i) / samples
    const x = dir[0] * t
    const y = dir[1] * t
    const z = f(x, y)
    if (Number.isFinite(z) && z >= zClip[0] - 1e-9 && z <= zClip[1] + 1e-9) cur.push([x, y, z])
    else if (cur.length) {
      runs.push(cur)
      cur = []
    }
  }
  if (cur.length) runs.push(cur)
  return runs
}
