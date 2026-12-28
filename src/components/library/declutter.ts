import { useLayoutEffect, type RefObject } from 'react'

/**
 * Label declutter for SVG figures. After every render the figure's `<text>`
 * elements are measured and, where two overlap or one leaves its drawing area,
 * the movable label is nudged to the nearest free spot (CSS `translate`, so the
 * React-managed x/y attributes are never touched). Axis tick labels
 * (`data-tick`) are fixed obstacles: annotations move around them, and a tick
 * is hidden only when no free spot exists for the annotation on top of it.
 * Labels inside a clipped group are kept inside that clip rectangle, so a
 * label can no longer be cut off by the plot area.
 */

interface Item {
  el: SVGTextElement
  r: { l: number; t: number; r: number; b: number }
  w: number
  h: number
  tx: number
  ty: number
  tick: boolean
  /** `data-fixed`: stays where it is and is never hidden (matrix cell entries); others move around it. */
  fixed: boolean
  bounds: { l: number; t: number; r: number; b: number }
}

const OVERLAP = 0.04
const PAD = 1

function overlapRatio(a: Item['r'], b: Item['r']): number {
  const w = Math.min(a.r, b.r) - Math.max(a.l, b.l) + PAD
  const h = Math.min(a.b, b.b) - Math.max(a.t, b.t) + PAD
  if (w <= 0 || h <= 0) return 0
  const small = Math.min((a.r - a.l) * (a.b - a.t), (b.r - b.l) * (b.b - b.t))
  return small > 0 ? (w * h) / small : 0
}

function shifted(r: Item['r'], dx: number, dy: number): Item['r'] {
  return { l: r.l + dx, t: r.t + dy, r: r.r + dx, b: r.b + dy }
}

/** Offset that brings `r` inside `bounds` (or as close as the size allows). */
function fit(r: Item['r'], bounds: Item['bounds']): [number, number] {
  let dx = 0
  let dy = 0
  if (r.r - r.l > bounds.r - bounds.l) dx = bounds.l - r.l
  else if (r.l < bounds.l) dx = bounds.l - r.l
  else if (r.r > bounds.r) dx = bounds.r - r.r
  if (r.b - r.t > bounds.b - bounds.t) dy = bounds.t - r.t
  else if (r.t < bounds.t) dy = bounds.t - r.t
  else if (r.b > bounds.b) dy = bounds.b - r.b
  return [dx, dy]
}

/** Nudge offsets within 150 px on a 3–4 px grid, nearest first (vertical moves win ties: they keep the label beside its anchor). */
const CANDIDATES: Array<[number, number]> = (() => {
  const out: Array<[number, number]> = []
  for (let dx = -150; dx <= 150; dx += 4) for (let dy = -150; dy <= 150; dy += 3) if (dx || dy) out.push([dx, dy])
  return out.sort((a, b) => Math.hypot(a[0], a[1] * 0.8) - Math.hypot(b[0], b[1] * 0.8))
})()

export function declutterSvg(svg: SVGSVGElement): void {
  const texts = Array.from(svg.querySelectorAll('text'))
  for (const t of texts) {
    t.style.translate = ''
    t.style.display = ''
    if (t.dataset.origText !== undefined) {
      // Undo an earlier line break (unless React has already replaced the content since).
      if (t.firstElementChild) t.textContent = t.dataset.origText
      delete t.dataset.origText
    }
    if (t.dataset.baseFont !== undefined) {
      t.style.fontSize = t.dataset.baseFont
      delete t.dataset.baseFont
    }
  }
  const sr = svg.getBoundingClientRect()
  if (sr.width === 0 || texts.length === 0) return
  const svgBounds = { l: sr.left + 1, t: sr.top + 1, r: sr.right - 1, b: sr.bottom - 1 }
  const clipBounds = new Map<Element, Item['bounds']>()
  const boundsFor = (el: SVGTextElement): Item['bounds'] => {
    const g = el.closest('g[clip-path]')
    if (!g) return svgBounds
    let b = clipBounds.get(g)
    if (!b) {
      const id = /url\(#([^)]+)\)/.exec(g.getAttribute('clip-path') ?? '')?.[1]
      const rect = id ? svg.querySelector(`[id="${id}"] rect`) : null
      if (rect) {
        const x = Number(rect.getAttribute('x'))
        const y = Number(rect.getAttribute('y'))
        const w = Number(rect.getAttribute('width'))
        const h = Number(rect.getAttribute('height'))
        b = { l: sr.left + x + 1, t: sr.top + y + 1, r: sr.left + x + w - 1, b: sr.top + y + h - 1 }
      } else b = svgBounds
      clipBounds.set(g, b)
    }
    return b
  }
  const items: Item[] = []
  for (const el of texts) {
    if (!(el.textContent ?? '').trim()) continue
    let rc = el.getBoundingClientRect()
    if (rc.width === 0) continue
    const bounds = boundsFor(el)
    const room = bounds.r - bounds.l
    // A plain-text label wider than its drawing area: break it at spaces into lines (tspans).
    if (rc.width > room && !el.hasAttribute('data-tick') && !el.hasAttribute('data-fixed') && el.childNodes.length === 1 && el.firstChild?.nodeType === Node.TEXT_NODE) {
      const text = el.textContent ?? ''
      const maxChars = Math.max(4, Math.floor((room / rc.width) * text.length))
      const lines: string[] = []
      let cur = ''
      for (const word of text.split(' ')) {
        const next = cur ? `${cur} ${word}` : word
        if (next.length > maxChars && cur) {
          lines.push(cur)
          cur = word
        } else cur = next
      }
      if (cur) lines.push(cur)
      if (lines.length > 1) {
        el.dataset.origText = text
        const x = el.getAttribute('x') ?? '0'
        el.textContent = ''
        lines.forEach((ln, i) => {
          const ts = document.createElementNS('http://www.w3.org/2000/svg', 'tspan')
          ts.setAttribute('x', x)
          ts.setAttribute('dy', i === 0 ? '0' : '1.15em')
          ts.textContent = ln
          el.appendChild(ts)
        })
        rc = el.getBoundingClientRect()
      }
    }
    // Still wider than its area (a single long word): shrink toward 11 px so it can fit.
    if (rc.width > room) {
      const fs = parseFloat(getComputedStyle(el).fontSize)
      const next = Math.max(11, Math.floor(fs * ((bounds.r - bounds.l) / rc.width)))
      if (next < fs) {
        el.dataset.baseFont = el.style.fontSize
        el.style.fontSize = `${next}px`
        rc = el.getBoundingClientRect()
      }
    }
    items.push({ el, r: { l: rc.left, t: rc.top, r: rc.right, b: rc.bottom }, w: rc.width, h: rc.height, tx: 0, ty: 0, tick: el.hasAttribute('data-tick'), fixed: el.hasAttribute('data-fixed'), bounds })
  }
  const move = (it: Item, dx: number, dy: number) => {
    it.r = shifted(it.r, dx, dy)
    it.tx += dx
    it.ty += dy
    it.el.style.translate = `${it.tx.toFixed(2)}px ${it.ty.toFixed(2)}px`
  }
  for (const it of items) {
    const [dx, dy] = fit(it.r, it.bounds)
    if (dx || dy) move(it, dx, dy)
  }
  // Fixed obstacles first: ticks (later tick hidden if it still collides with an earlier one).
  const placed: Item[] = items.filter((i) => i.fixed)
  for (const it of items.filter((i) => i.tick)) {
    if (placed.some((p) => overlapRatio(it.r, p.r) > OVERLAP)) it.el.style.display = 'none'
    else placed.push(it)
  }
  const ticks = placed.filter((p) => p.tick)
  const movable = items.filter((i) => !i.tick && !i.fixed)
  const base = movable.map((i) => i.r)
  const attempt = (order: number[]) => {
    const rects = placed.map((p) => p.r)
    const off: Array<[number, number]> = movable.map(() => [0, 0])
    const bad: number[] = []
    let score = 0
    for (const k of order) {
      const conflicts = (r: Item['r']) => rects.reduce((s, p) => s + overlapRatio(r, p), 0)
      let best: [number, number] = [0, 0]
      let bestScore = conflicts(base[k])
      if (bestScore > OVERLAP) {
        for (const [dx, dy] of CANDIDATES) {
          const r = shifted(base[k], dx, dy)
          const [fx, fy] = fit(r, movable[k].bounds)
          if (fx || fy) continue
          const sc = conflicts(r)
          if (sc < bestScore) {
            bestScore = sc
            best = [dx, dy]
            if (sc <= OVERLAP) break
          }
        }
      }
      off[k] = best
      rects.push(shifted(base[k], best[0], best[1]))
      if (bestScore > OVERLAP) {
        score += bestScore
        bad.push(k)
      }
    }
    return { off, score, bad }
  }
  // Greedy placement is order-dependent: try a few orders and keep the cleanest result.
  const idx = movable.map((_, k) => k)
  const area = (k: number) => (base[k].r - base[k].l) * (base[k].b - base[k].t)
  const orders = [idx, idx.slice().reverse(), idx.slice().sort((a, b) => area(b) - area(a))]
  let result = attempt(orders[0])
  for (let n = 1; result.score > 0 && n < 6; n++) {
    const next = n < orders.length ? orders[n] : [...result.bad, ...idx.filter((k) => !result.bad.includes(k))]
    const r = attempt(next)
    if (r.score < result.score) result = r
  }
  movable.forEach((it, k) => {
    const [dx, dy] = result.off[k]
    if (dx || dy) move(it, dx, dy)
    // Still on top of a tick: the annotation wins, the tick label is hidden.
    for (const tk of ticks) {
      if (tk.el.style.display !== 'none' && overlapRatio(it.r, tk.r) > OVERLAP) tk.el.style.display = 'none'
    }
  })
}

/** Run the declutter pass after every render of the figure that owns `ref` (an element containing the svg). */
export function useDeclutter(ref: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    const svg = ref.current?.querySelector('svg')
    if (!svg) return
    declutterSvg(svg)
    const again = () => declutterSvg(svg)
    void document.fonts?.ready.then(again)
    document.fonts?.addEventListener('loadingdone', again)
    return () => document.fonts?.removeEventListener('loadingdone', again)
  })
}
