import { useEffect, type RefObject } from 'react'

/**
 * Generic label de-collision for every University Library figure (applied once by the chapter page, so
 * every textbook benefits without per-figure patches):
 * 1. Axis tick labels yield: a tick label (Plane ticks carry data-tick; other charts' plain numeric labels in
 *    the muted tick style count too) is hidden when it overlaps a content label or an earlier tick label.
 *    Grid lines stay, so the scale is still readable; content labels are never hidden.
 * 2. Content labels stay inside their SVG: a label that would be clipped at the SVG edge is shifted inward.
 * Re-runs after any figure re-render (slider, drag) and on resize. Our own DOM writes are made with the
 * observer disconnected, so they never retrigger it.
 */
const NUMERIC = /^[−-]?\d+(?:[.,]\d+)?%?$/

function isTick(t: SVGTextElement): boolean {
  if (t.hasAttribute('data-tick')) return true
  const cls = t.getAttribute('class') ?? ''
  const parentCls = t.parentElement?.getAttribute('class') ?? ''
  const muted = cls.includes('fill-ink-muted') || parentCls.includes('fill-ink-muted')
  return muted && !t.getAttribute('paint-order') && NUMERIC.test((t.textContent ?? '').trim())
}

function overlap(a: DOMRect, b: DOMRect): boolean {
  const w = Math.min(a.right, b.right) - Math.max(a.left, b.left)
  const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
  return w > 0.5 && h > 0.5 && (w * h) / Math.min(a.width * a.height, b.width * b.height) > 0.1
}

function layout(root: HTMLElement) {
  for (const svg of root.querySelectorAll<SVGSVGElement>('figure.article-figure svg[role=img]')) {
    const texts = [...svg.querySelectorAll<SVGTextElement>('text')]
    // reset previous adjustments
    for (const t of texts) {
      if (t.dataset.ulHidden) {
        t.removeAttribute('display')
        delete t.dataset.ulHidden
      }
      if (t.dataset.ulShift) {
        t.removeAttribute('transform')
        delete t.dataset.ulShift
      }
    }
    const box = svg.getBoundingClientRect()
    if (box.width === 0) continue
    const content = texts.filter((t) => !isTick(t) && (t.textContent ?? '').trim())
    // 2. keep content labels inside the SVG (only labels without their own transform)
    for (const t of content) {
      if (t.getAttribute('transform')) continue
      const r = t.getBoundingClientRect()
      const scale = box.width / (svg.viewBox.baseVal?.width || box.width)
      let dx = 0
      let dy = 0
      if (r.right > box.right - 1) dx = -(r.right - box.right + 2)
      if (r.left + dx < box.left + 1) dx = box.left + 2 - r.left
      if (r.bottom > box.bottom - 1) dy = -(r.bottom - box.bottom + 2)
      if (r.top + dy < box.top + 1) dy = box.top + 2 - r.top
      if (dx || dy) {
        t.setAttribute('transform', `translate(${dx / scale} ${dy / scale})`)
        t.dataset.ulShift = '1'
      }
    }
    // 1b. haloed annotation labels (paint-order stroke) that collide with an earlier content label are nudged
    //     vertically to the nearest free slot (±1, ±2 line heights) that stays inside the SVG; never hidden.
    const placed: DOMRect[] = []
    for (const t of content) {
      let r = t.getBoundingClientRect()
      if (t.getAttribute('paint-order') && !t.getAttribute('transform') && placed.some((p) => overlap(r, p))) {
        const scale = box.width / (svg.viewBox.baseVal?.width || box.width)
        for (const k of [1, -1, 2, -2]) {
          const dy = k * (r.height + 1)
          const moved = new DOMRect(r.x, r.y + dy, r.width, r.height)
          if (moved.top >= box.top && moved.bottom <= box.bottom && !placed.some((p) => overlap(moved, p))) {
            t.setAttribute('transform', `translate(0 ${dy / scale})`)
            t.dataset.ulShift = '1'
            r = moved
            break
          }
        }
      }
      placed.push(r)
    }
    // 1. tick labels yield to content labels and to earlier ticks
    const contentRects = content.map((t) => t.getBoundingClientRect())
    const kept: DOMRect[] = []
    for (const t of texts.filter(isTick)) {
      const r = t.getBoundingClientRect()
      if (r.width === 0) continue
      const outside = r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1
      if (outside || contentRects.some((c) => overlap(r, c)) || kept.some((k) => overlap(r, k))) {
        t.setAttribute('display', 'none')
        t.dataset.ulHidden = '1'
      } else kept.push(r)
    }
  }
}

export function useFigureLabelLayout(ref: RefObject<HTMLElement | null>, key: unknown) {
  useEffect(() => {
    const root = ref.current
    if (!root || typeof MutationObserver === 'undefined') return
    let frame = 0
    const opts: MutationObserverInit = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['x', 'y', 'd', 'viewBox', 'width', 'height'] }
    const observer = new MutationObserver(() => schedule())
    const run = () => {
      frame = 0
      observer.disconnect()
      try {
        layout(root)
      } finally {
        observer.observe(root, opts)
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(run)
    }
    observer.observe(root, opts)
    window.addEventListener('resize', schedule)
    schedule()
    const late = window.setTimeout(schedule, 800) // lazy figure chunks / fonts
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', schedule)
      window.clearTimeout(late)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [ref, key])
}
