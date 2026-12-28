import type { CSSProperties } from 'react'
import type { Series } from '@/components/library/viz-kit'

/** Tinted HTML-table cell background from a series colour. */
export const tint = (series: Series | 'lib-ink', pct = 28): CSSProperties => ({ background: `color-mix(in srgb, var(--${series}) ${pct}%, transparent)` })
