/**
 * UC04 chapter 11 — pure mathematics for f11-1 … f11-4, i11-1 and i11-2 (change of variables and the Jacobian).
 */

type V2 = [number, number]

/** True minus-free significant-figure text: `sig(0.2, 4)` → "0.2000". Non-finite → "—". */
export function sig(v: number, digits: number): string {
  if (!Number.isFinite(v)) return '—'
  return Number(v.toPrecision(digits)) === 0 ? '0' : v.toPrecision(digits).replace('-', '−')
}

/* ───────── f11-1: x = 3u, y = 2v ───────── */

export const F111_SX = 3
export const F111_SY = 2
export const F111_FACTOR = F111_SX * F111_SY
export const F111_ELLIPSE_AREA = F111_FACTOR * Math.PI
/** Highlighted cell of the disk, and its image; areas 0.0625 and 0.375. */
export const F111_CELL: [V2, V2] = [[0.25, 0.25], [0.5, 0.5]]
export const f111Image = (p: V2): V2 => [F111_SX * p[0], F111_SY * p[1]]
export const F111_CELL_AREA = (F111_CELL[1][0] - F111_CELL[0][0]) * (F111_CELL[1][1] - F111_CELL[0][1])
export const F111_IMAGE_AREA = F111_FACTOR * F111_CELL_AREA
/** Half-chord of the unit disk at coordinate c (0 when |c| ≥ 1). */
export const diskHalfChord = (c: number) => (Math.abs(c) >= 1 ? 0 : Math.sqrt(1 - c * c))
export const F111_GRID = Array.from({ length: 9 }, (_, k) => (k - 4) / 4)

/* ───────── i11-1: linear change of variables ───────── */

export interface Lin {
  a: number
  b: number
  c: number
  d: number
}
export const I111_DEFAULT = { m: { a: 1, b: 2, c: 1, d: -1 } as Lin, x0: -1.5, y0: 0.5, w: 1, h: 0.5 }
export const I111_VIEW = 8
export const detLin = (m: Lin) => m.a * m.d - m.b * m.c
export const isSingular = (m: Lin) => Math.abs(detLin(m)) < 1e-9
export const applyLin = (m: Lin, p: V2): V2 => [m.a * p[0] + m.b * p[1], m.c * p[0] + m.d * p[1]]
export const swapRows = (m: Lin): Lin => ({ a: m.c, b: m.d, c: m.a, d: m.b })
export const UNIT_SQUARE: V2[] = [[0, 0], [1, 0], [1, 1], [0, 1]]
export const rectCorners = (x0: number, y0: number, w: number, h: number): V2[] => [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]]
/** Shoelace area (absolute value) of a polygon. */
export function polygonArea(pts: V2[]): number {
  let s = 0
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i]
    const q = pts[(i + 1) % pts.length]
    s += p[0] * q[1] - q[0] * p[1]
  }
  return Math.abs(s) / 2
}
/** Do any of the points leave the square window [−view, view]²? */
export const leavesView = (pts: V2[], view = I111_VIEW) => pts.some((p) => Math.abs(p[0]) > view + 1e-9 || Math.abs(p[1]) > view + 1e-9)
export interface LinReadout {
  det: number
  unitArea: number
  rectArea: number
  imageArea: number
  /** null when the map is singular. */
  ratio: number | null
  orientation: 'kept' | 'reversed' | 'collapsed'
}
export function linReadout(m: Lin, w: number, h: number): LinReadout {
  const det = detLin(m)
  const singular = isSingular(m)
  const rect = w * h
  return {
    det: singular ? 0 : det,
    unitArea: singular ? 0 : Math.abs(det),
    rectArea: rect,
    imageArea: singular ? 0 : Math.abs(det) * rect,
    ratio: singular ? null : (Math.abs(det) * rect) / rect,
    orientation: singular ? 'collapsed' : det > 0 ? 'kept' : 'reversed',
  }
}
export const SINGULAR_TEXT = 'det = 0: the map squashes the plane onto a line (or a point); it cannot be undone, so it is not a change of variables.'

/* ───────── f11-2 / i11-2: the maps and their Jacobians ───────── */

export type MapId = 'M1' | 'M2' | 'M3'
export const MAP_IDS: MapId[] = ['M1', 'M2', 'M3']
export const MAP_LABEL: Record<MapId, string> = { M1: 'M1: x = u² − v², y = 2uv', M2: 'M2 (polar): x = u cos v, y = u sin v', M3: 'M3: x = u e^v, y = u e^(−v)' }
export const MAP_J_TEXT: Record<MapId, string> = { M1: 'J = 4(u² + v²)', M2: 'J = u', M3: 'J = −2u' }

export function mapXY(id: MapId, u: number, v: number): V2 {
  if (id === 'M1') return [u * u - v * v, 2 * u * v]
  if (id === 'M2') return [u * Math.cos(v), u * Math.sin(v)]
  return [u * Math.exp(v), u * Math.exp(-v)]
}
export interface Partials {
  xu: number
  yu: number
  xv: number
  yv: number
  J: number
}
export function partials(id: MapId, u: number, v: number): Partials {
  let xu: number, yu: number, xv: number, yv: number
  if (id === 'M1') {
    xu = 2 * u; yu = 2 * v; xv = -2 * v; yv = 2 * u
  } else if (id === 'M2') {
    xu = Math.cos(v); yu = Math.sin(v); xv = -u * Math.sin(v); yv = u * Math.cos(v)
  } else {
    xu = Math.exp(v); yu = Math.exp(-v); xv = u * Math.exp(v); yv = -u * Math.exp(-v)
  }
  return { xu, yu, xv, yv, J: xu * yv - xv * yu }
}
export const jacobian = (id: MapId, u: number, v: number) => partials(id, u, v).J

/** f11-2: the fixed cell of x = u² − v², y = 2uv. */
export const F112 = { u0: 1, v0: 0.5, du: 0.2, dv: 0.2 }
export const F112_CORNERS_UV: V2[] = [[1, 0.5], [1.2, 0.5], [1.2, 0.7], [1, 0.7]]
export const f112Image = (u: number, v: number): V2 => mapXY('M1', u, v)
export const F112_GRID_U = [0.8, 1.0, 1.2, 1.4]
export const F112_GRID_V = [0.3, 0.5, 0.7, 0.9]
export const F112_PARALLELOGRAM_AREA = Math.abs(jacobian('M1', F112.u0, F112.v0)) * F112.du * F112.dv
/** ∬ 4(u² + v²) du dv over [1, 1.2] × [0.5, 0.7], in closed form. */
export const F112_CELL_AREA = 4 * (((1.2 ** 3 - 1) / 3) * 0.2 + ((0.7 ** 3 - 0.5 ** 3) / 3) * 0.2)

export type Anchor = 'centre' | 'corner'
export const I112_DEFAULT = { map: 'M1' as MapId, u0: 1, v0: 0.5, h: 0.2, anchor: 'centre' as Anchor }
export const I112_U_RANGE: V2 = [0.2, 2]
export const I112_V_RANGE: V2 = [-1.5, 1.5]
export const BLOCK_ZERO = 'the cell reaches u = 0, where this map folds or collapses (J = 0); move the point to the right or shrink h'
export const BLOCK_TINY = 'cell too small to measure reliably'

export function cellBounds(anchor: Anchor, u0: number, v0: number, h: number): { u: V2; v: V2 } {
  return anchor === 'centre' ? { u: [u0 - h / 2, u0 + h / 2], v: [v0 - h / 2, v0 + h / 2] } : { u: [u0, u0 + h], v: [v0, v0 + h] }
}
/** Image of the cell boundary, counterclockwise in the uv-plane, `perSide` points on each of the four sides (default 200). */
export function cellBoundaryImage(id: MapId, b: { u: V2; v: V2 }, perSide = 200): V2[] {
  const out: V2[] = []
  const [ul, ur] = b.u
  const [vl, vr] = b.v
  for (let k = 0; k < perSide; k++) out.push(mapXY(id, ul + ((ur - ul) * k) / perSide, vl))
  for (let k = 0; k < perSide; k++) out.push(mapXY(id, ur, vl + ((vr - vl) * k) / perSide))
  for (let k = 0; k < perSide; k++) out.push(mapXY(id, ur - ((ur - ul) * k) / perSide, vr))
  for (let k = 0; k < perSide; k++) out.push(mapXY(id, ul, vr - ((vr - vl) * k) / perSide))
  return out
}
export interface Microscope {
  blocked: string | null
  xy: V2
  J: number
  part: Partials
  predicted: number
  exact: number
  ratio: number | null
  relErrPct: number | null
  orientation: 'kept' | 'reversed'
  /** Corners of the predicted parallelogram (cyclic order). */
  para: V2[]
  image: V2[]
}
export function microscope(id: MapId, u0: number, v0: number, h: number, anchor: Anchor): Microscope {
  const b = cellBounds(anchor, u0, v0, h)
  const part = partials(id, u0, v0)
  const xy = mapXY(id, u0, v0)
  const base: Microscope = { blocked: null, xy, J: part.J, part, predicted: Math.abs(part.J) * h * h, exact: NaN, ratio: null, relErrPct: null, orientation: part.J > 0 ? 'kept' : 'reversed', para: [], image: [] }
  if (b.u[0] <= 0 || (id === 'M2' && h > 2 * Math.PI)) return { ...base, blocked: BLOCK_ZERO }
  const image = cellBoundaryImage(id, b)
  const exact = polygonArea(image)
  const U: V2 = [part.xu * h, part.yu * h]
  const W: V2 = [part.xv * h, part.yv * h]
  const o: V2 = anchor === 'centre' ? [xy[0] - (U[0] + W[0]) / 2, xy[1] - (U[1] + W[1]) / 2] : xy
  const para: V2[] = [o, [o[0] + U[0], o[1] + U[1]], [o[0] + U[0] + W[0], o[1] + U[1] + W[1]], [o[0] + W[0], o[1] + W[1]]]
  const out = { ...base, exact, para, image }
  if (out.predicted < 1e-12) return { ...out, blocked: BLOCK_TINY }
  return { ...out, ratio: exact / out.predicted, relErrPct: (Math.abs(exact - out.predicted) / exact) * 100 }
}
/** Auto-centred window of the xy-panel: half-width 3h·max(1, √|J|). */
export function microscopeWindow(xy: V2, J: number, h: number): { x: V2; y: V2 } {
  const hw = 3 * h * Math.max(1, Math.sqrt(Math.abs(J)))
  return { x: [xy[0] - hw, xy[0] + hw], y: [xy[1] - hw, xy[1] + hw] }
}
/** Closed form of the M1 exact area for a centred cell: 4h²(u0² + v0² + h²/6). */
export const m1CentredArea = (u0: number, v0: number, h: number) => 4 * h * h * (u0 * u0 + v0 * v0 + (h * h) / 6)

/* ───────── f11-3: polar map ───────── */

export const F113_R = [0, 0.5, 1, 1.5, 2]
export const F113_THETA = [0, Math.PI / 4, Math.PI / 2]
export const F113_CELL_AREA = 0.5 * (Math.PI / 4)
export const ringArea = (r1: number, r2: number, dTheta = Math.PI / 4) => 0.5 * (r2 * r2 - r1 * r1) * dTheta
export const F113_RINGS: number[] = F113_R.slice(0, 4).map((r, k) => ringArea(r, F113_R[k + 1]))

/* ───────── f11-4: u = x, v = xy ───────── */

export const F114_V = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75]
export const F114_LABELLED = [0.5, 1, 1.5]
export const F114_RECT = { x: 1, y: 2 }
/** Hyperbola xy = v from its entry point (v/2, 2) to its exit point (1, v). */
export const f114Hyperbola = (v: number, t: number): V2 => {
  const x = v / 2 + (1 - v / 2) * t
  return [x, v / x]
}
export const f114Entry = (v: number): V2 => [v / 2, 2]
export const f114Exit = (v: number): V2 => [1, v]
export const F114_TRIANGLE: V2[] = [[0, 0], [1, 0], [1, 2]]
