/**
 * Small 3-D scene helpers shared by UC04 chapters 19 and 20: a fixed-height `Scene3D` panel with the textbook defaults,
 * direction arrowheads on curves, normals and stick-figures. Pure builders return `Scene3DLine`s.
 */
import { Scene3D, type Scene3DDot, type Scene3DLabel, type Scene3DLine } from '@/components/library/surface-kit'
import type { Quad3 } from '@/components/library/view3d'
import { TEXT_VIEW, arrow3, lineOf, type P3 } from './solid3'
import { add3, scale3 } from './vec3'

export type Box3 = [[number, number], [number, number], [number, number]]

/** One 3-D panel: shaded quads without outlines, lines, dots and labels. */
export function ScenePanel({ label, bounds, quads = [], lines = [], dots = [], labels = [], max = 300, view = TEXT_VIEW, pad = 30 }: { label: string; bounds: Box3; quads?: Quad3[]; lines?: Scene3DLine[]; dots?: Scene3DDot[]; labels?: Scene3DLabel[]; max?: number; view?: [number, number]; pad?: number }) {
  return <Scene3D view={view} bounds={bounds} label={label} quads={quads} quadStroke="none" lines={lines} dots={dots} labels={labels} maxHeight={max} aspectPad={pad} />
}

/** Direction arrowheads on the curve p(t): a short arrow centred on p(t) for each t (half-width dt), pointing toward increasing `dir`·t. */
export function heads3(p: (t: number) => P3, ts: number[], series: Scene3DLine['series'], dt = 0.05, width = 4, dir: 1 | -1 = 1): Scene3DLine[] {
  return ts.map((t) => arrow3(p(t - (dir * dt) / 2), p(t + (dir * dt) / 2), series, width))
}

/** Arrow of the vector v scaled to length `len` (the vector's own length when `len` is omitted) from `at`. */
export function normalArrow(at: P3, v: P3, series: Scene3DLine['series'] = 'lib-ink', len = 0.4, width = 2.5, extra: Partial<Scene3DLine> = {}): Scene3DLine {
  const m = Math.hypot(v[0], v[1], v[2])
  return arrow3(at, add3(at, scale3(v, len / m)), series, width, extra)
}

/** A small stick figure standing at `foot` with its head along `up` (unit), `side` a unit vector for the arms. */
export function stickFigure(foot: P3, up: P3, side: P3, size = 0.4, series: Scene3DLine['series'] = 'lib-ink'): { lines: Scene3DLine[]; head: Scene3DDot } {
  const at = (h: number, s = 0): P3 => add3(foot, add3(scale3(up, size * h), scale3(side, size * s)))
  const lines: Scene3DLine[] = [
    lineOf([at(0, -0.22), at(0.55), at(0, 0.22)], series, 2.5), // legs
    lineOf([at(0.55), at(0.95)], series, 2.5), // body
    lineOf([at(0.8, -0.3), at(0.8, 0.3)], series, 2.5), // arms
  ]
  return { lines, head: { at: at(1.12), series: 'lib-ink', r: 4.5, open: true } }
}
