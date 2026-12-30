/**
 * UC10 — pure geometry for node-and-arrow diagrams (causal loop diagrams and pipe networks): node rectangles,
 * curved links clipped at the node borders, positions of sign circles / delay marks / tags, and an overlap check
 * used by the tests (no label under another, no link through a foreign node).
 */
import type { Pnt, Role } from './diagram'

export interface GNode {
  id: string
  x: number
  y: number
  /** Text lines (plain text nodes have no outline). */
  lines: string[]
  /** Explicit half-sizes (default: estimated from the text). */
  w?: number
  h?: number
  /** Draw a box around the text. */
  box?: boolean
  role?: Role
  bold?: boolean
  size?: number
}

export interface GLink {
  from: string
  to: string
  /** Polarity sign; omit for links without polarity (pipes, chapter 4). */
  sign?: '+' | '−'
  delay?: boolean
  /** Control-point offset in px, positive = to the right of the direction of travel (screen, y down). */
  bend?: number
  role?: Role
  dashed?: boolean
  width?: number
  /** Loop code written next to the link (R/B + number). */
  tag?: { text: string; role: Role }
  /** Position of the tag along the curve (default 0.2) and the side it sits on (default 1; -1 flips it). */
  tagAt?: number
  tagSide?: 1 | -1
  /** Position of the sign circle along the curve (default 0.5). */
  signAt?: number
  /** Extra clearance at the head end (px). */
  gap?: number
  /** Label (name, value …) near the curve: absolute offset from the curve midpoint. */
  label?: { lines: string[]; dx: number; dy: number; anchor?: 'start' | 'middle' | 'end'; role?: Role }
  /** Draw a valve (bow-tie) at the curve midpoint. */
  valve?: boolean
}

export const CHAR_W = 0.58

export function nodeSize(n: GNode): { w: number; h: number } {
  const size = n.size ?? 13
  const lw = Math.max(...n.lines.map((l) => l.length)) * size * CHAR_W
  const w = n.w ?? lw + (n.box ? 22 : 8)
  const h = n.h ?? n.lines.length * (size + 2.5) + (n.box ? 14 : 4)
  return { w, h }
}

export const rectOf = (n: GNode) => {
  const { w, h } = nodeSize(n)
  return { l: n.x - w / 2, r: n.x + w / 2, t: n.y - h / 2, b: n.y + h / 2 }
}

/** Point where the ray from the node centre towards `to` leaves the node rectangle grown by `pad`. */
function exitPoint(n: GNode, to: Pnt, pad: number): Pnt {
  const { w, h } = nodeSize(n)
  const dx = to[0] - n.x
  const dy = to[1] - n.y
  const hw = w / 2 + pad
  const hh = h / 2 + pad
  const t = Math.min(dx === 0 ? Infinity : hw / Math.abs(dx), dy === 0 ? Infinity : hh / Math.abs(dy))
  return [n.x + dx * t, n.y + dy * t]
}

export interface LinkGeom {
  pts: [Pnt, Pnt, Pnt]
  at: (t: number) => Pnt
  tangent: (t: number) => Pnt
  /** Unit normal pointing to the right of the direction of travel. */
  normal: (t: number) => Pnt
}

export function linkGeom(nodes: Record<string, GNode>, l: GLink): LinkGeom {
  const a = nodes[l.from]
  const b = nodes[l.to]
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy) || 1
  const bend = l.bend ?? 0
  // control point: chord midpoint pushed to the right of the direction of travel (screen coordinates)
  const c: Pnt = [(a.x + b.x) / 2 - (dy / len) * bend, (a.y + b.y) / 2 + (dx / len) * bend]
  const p0 = exitPoint(a, c, 3)
  const p1 = exitPoint(b, c, 4 + (l.gap ?? 0))
  const at = (t: number): Pnt => [(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0], (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1]]
  const tangent = (t: number): Pnt => {
    const tx = 2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0])
    const ty = 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1])
    const m = Math.hypot(tx, ty) || 1
    return [tx / m, ty / m]
  }
  const normal = (t: number): Pnt => {
    const [tx, ty] = tangent(t)
    return [-ty, tx]
  }
  return { pts: [p0, c, p1], at, tangent, normal }
}

/* ───────────── layout check (tests) ───────────── */

type Rect = { l: number; r: number; t: number; b: number }
const overlaps = (a: Rect, b: Rect, m = 0) => a.l < b.r + m && a.r > b.l - m && a.t < b.b + m && a.b > b.t - m
const inside = (p: Pnt, r: Rect, m = 0) => p[0] > r.l - m && p[0] < r.r + m && p[1] > r.t - m && p[1] < r.b + m

/** Returns a list of human-readable problems: overlapping nodes, links passing through foreign nodes, sign circles / tags on nodes. */
export function layoutProblems(nodes: GNode[], links: GLink[], opts: { bounds?: { w: number; h: number }; margin?: number } = {}): string[] {
  const problems: string[] = []
  const map = Object.fromEntries(nodes.map((n) => [n.id, n]))
  const rects = nodes.map((n) => ({ id: n.id, r: rectOf(n) }))
  const m = opts.margin ?? 4
  for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) if (overlaps(rects[i].r, rects[j].r, 2)) problems.push(`nodes ${rects[i].id} and ${rects[j].id} overlap`)
  for (const { id, r } of rects) {
    if (opts.bounds && (r.l < 0 || r.t < 0 || r.r > opts.bounds.w || r.b > opts.bounds.h)) problems.push(`node ${id} outside the drawing`)
  }
  for (const l of links) {
    const g = linkGeom(map, l)
    const name = `${l.from}→${l.to}`
    for (let k = 1; k < 20; k++) {
      const p = g.at(k / 20)
      for (const { id, r } of rects) if (id !== l.from && id !== l.to && inside(p, r, m)) problems.push(`link ${name} passes through ${id}`)
    }
    const marks: { what: string; p: Pnt; rad: number }[] = []
    if (l.sign) marks.push({ what: 'sign', p: g.at(l.signAt ?? 0.5), rad: 9 })
    if (l.delay) marks.push({ what: 'delay', p: g.at(0.3), rad: 8 })
    if (l.tag) {
      const ta = l.tagAt ?? 0.2
      const side = l.tagSide ?? 1
      const p = g.at(ta)
      const nrm = g.normal(ta)
      marks.push({ what: 'tag', p: [p[0] - nrm[0] * 14 * side, p[1] - nrm[1] * 14 * side], rad: 10 })
    }
    for (const mk of marks) {
      for (const { id, r } of rects) if (inside(mk.p, r, mk.rad - 2)) problems.push(`${mk.what} of ${name} sits on node ${id}`)
    }
  }
  return problems
}
