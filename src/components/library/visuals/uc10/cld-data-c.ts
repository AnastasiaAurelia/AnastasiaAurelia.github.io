/**
 * UC10 chapter 13 — node and link layout of f13-2, the one-page causal loop diagram of People Express
 * (portrait 850 × 1100, y downward), and the loop labels placed at the loop centres. Pure data; geometry in
 * cld-geom.ts, drawing in cld.tsx / ch13.tsx; checked by __tests__/uc10-ch13-layout.test.ts.
 */
import type { GLink, GNode } from './cld-geom'
import type { Layout } from './cld-data'

const S = 14

const n = (id: string, x: number, y: number, lines: string[], extra: Partial<GNode> = {}): GNode => ({ id, x, y, lines, size: S, role: 'ink', ...extra })

const NODES: GNode[] = [
  n('MK', 150, 150, ['Marketing', 'spending']),
  n('REV', 450, 150, ['Revenue']),
  n('PRO', 750, 150, ['Profit']),
  n('PAS', 450, 330, ['Passengers', 'carried']),
  n('APU', 750, 330, ['Aircraft', 'purchases']),
  n('LF', 600, 450, ['Load factor']),
  n('PEF', 80, 280, ['PE fare']),
  n('CF', 80, 380, ['Competitor', 'fare']),
  n('AC', 750, 560, ['Aircraft'], { bold: true }),
  n('SQ', 150, 600, ['Service quality', 'perceived by', 'customers']),
  n('EPA', 600, 720, ['Employees', 'per aircraft'], { bold: true }),
  n('WW', 450, 860, ['Workweek']),
  n('EMP', 750, 860, ['Employees'], { bold: true }),
  n('TO', 450, 1010, ['Turnover']),
  n('HI', 750, 1010, ['Hiring']),
]

const k = 'muted' as const
const L = (from: string, to: string, sign: '+' | '−', extra: Partial<GLink> = {}): GLink => ({ from, to, sign, role: k, width: 2, signAt: 0.78, ...extra })

const LINKS: GLink[] = [
  // R1, R2 and B1 (top right)
  L('PRO', 'APU', '+'),
  L('APU', 'AC', '+', { delay: true }),
  L('AC', 'PAS', '+', { bend: -130 }),
  L('PAS', 'REV', '+'),
  L('REV', 'PRO', '+'),
  L('REV', 'MK', '+'),
  L('MK', 'PAS', '+', { bend: 40 }),
  L('AC', 'LF', '−'),
  L('PAS', 'LF', '+'),
  L('LF', 'PRO', '+', { bend: 25 }),
  // B2 (long left chain)
  L('AC', 'EPA', '−'),
  L('EPA', 'WW', '−'),
  L('WW', 'SQ', '−'),
  L('SQ', 'PAS', '+', { delay: true }),
  // B3 and R3 (bottom)
  L('EMP', 'EPA', '+'),
  L('EPA', 'HI', '−', { bend: 90 }),
  L('HI', 'EMP', '+', { delay: true }),
  L('WW', 'TO', '+'),
  L('TO', 'EMP', '−'),
  // inputs, outside every loop
  L('PEF', 'PAS', '−', { width: 1.2, dashed: true, signAt: 0.8 }),
  L('CF', 'PAS', '+', { width: 1.2, dashed: true, signAt: 0.8 }),
]

export const PEOPLE_EXPRESS: Layout = { w: 850, h: 1100, nodes: NODES, links: LINKS }

/**
 * f13-2 for narrow containers (288 wide): the same fifteen variables and twenty-one links as short symbols in three
 * columns, so that every link has room for its sign and delay mark. Symbols are explained in a key under the drawing.
 */
const sn = (id: string, x: number, y: number, extra: Partial<GNode> = {}): GNode => ({ id, x, y, lines: [id], size: 14, role: 'ink', ...extra })
export const PEOPLE_EXPRESS_NARROW: Layout = {
  w: 288,
  h: 640,
  nodes: [
    sn('MK', 52, 70),
    sn('REV', 144, 70),
    sn('PRO', 244, 70),
    sn('PAS', 144, 170),
    sn('APU', 244, 170),
    sn('LF', 196, 250),
    sn('PEF', 30, 150),
    sn('CF', 30, 215),
    sn('AC', 244, 330, { bold: true }),
    sn('SQ', 52, 350),
    sn('EPA', 160, 420, { bold: true }),
    sn('WW', 80, 505),
    sn('EMP', 250, 505, { bold: true }),
    sn('TO', 80, 595),
    sn('HI', 250, 600),
  ],
  links: [
    L('PRO', 'APU', '+'),
    L('APU', 'AC', '+', { delay: true }),
    L('AC', 'PAS', '+', { bend: -60 }),
    L('PAS', 'REV', '+'),
    L('REV', 'PRO', '+'),
    L('REV', 'MK', '+'),
    L('MK', 'PAS', '+', { bend: 20 }),
    L('AC', 'LF', '−'),
    L('PAS', 'LF', '+'),
    L('LF', 'PRO', '+', { bend: -25 }),
    L('AC', 'EPA', '−'),
    L('EPA', 'WW', '−'),
    L('WW', 'SQ', '−'),
    L('SQ', 'PAS', '+', { delay: true }),
    L('EMP', 'EPA', '+'),
    L('EPA', 'HI', '−', { bend: 40 }),
    L('HI', 'EMP', '+', { delay: true }),
    L('WW', 'TO', '+'),
    L('TO', 'EMP', '−'),
    L('PEF', 'PAS', '−', { width: 1.2, dashed: true, signAt: 0.6 }),
    L('CF', 'PAS', '+', { width: 1.2, dashed: true, signAt: 0.6 }),
  ],
}

/** Loop labels: loop symbol centred at (x, y), the short phrase beside it (`side`), direction of travel. */
export interface LoopLabel {
  code: string
  name: string
  x: number
  y: number
  clockwise: boolean
  kind: 'R' | 'B'
  /** Phrase lines and where they go relative to the symbol. */
  lines: string[]
  side: 'below' | 'right' | 'left'
  /** Explicit text anchor position (overrides `side`). */
  textAt?: { x: number; y: number; anchor: 'start' | 'middle' | 'end' }
}

/** Where the phrase of a loop label is drawn (text anchor position and alignment). */
export function labelText(l: LoopLabel): { x: number; y: number; anchor: 'start' | 'middle' | 'end' } {
  if (l.textAt) return l.textAt
  if (l.side === 'right') return { x: l.x + 28, y: l.y, anchor: 'start' }
  if (l.side === 'left') return { x: l.x - 28, y: l.y, anchor: 'end' }
  return { x: l.x, y: l.y + 24 + (l.lines.length * 16) / 2, anchor: 'middle' }
}

export const LOOP_LABELS: LoopLabel[] = [
  { code: 'R1', name: 'Growth financed by profit', x: 650, y: 240, clockwise: true, kind: 'R', lines: ['Growth', 'financed', 'by profit'], side: 'below' },
  { code: 'R2', name: 'Marketing', x: 350, y: 215, clockwise: false, kind: 'R', lines: ['Marketing'], side: 'below' },
  { code: 'B1', name: 'Empty seats', x: 702, y: 395, clockwise: true, kind: 'B', lines: ['Empty seats'], side: 'below' },
  { code: 'B2', name: 'Quality erosion', x: 330, y: 560, clockwise: true, kind: 'B', lines: ['Quality', 'erosion'], side: 'below' },
  { code: 'B3', name: 'Hiring catches up', x: 716, y: 935, clockwise: false, kind: 'B', lines: ['Hiring', 'catches up'], side: 'right', textAt: { x: 764, y: 935, anchor: 'start' } },
  { code: 'R3', name: 'Burnout spiral', x: 560, y: 845, clockwise: false, kind: 'R', lines: ['Burnout', 'spiral'], side: 'below' },
]

/** Nodes that carry a small italic "stock" tag below the name. */
export const STOCK_NODES = ['AC', 'EMP'] as const

export const DELAYED = ['APU→AC', 'SQ→PAS', 'HI→EMP'] as const

/** Counts of the minus links on each loop's path (for the legend table and the tests). */
export const LOOP_PATHS: Record<string, string[]> = {
  R1: ['PRO', 'APU', 'AC', 'PAS', 'REV'],
  R2: ['REV', 'MK', 'PAS'],
  B1: ['AC', 'LF', 'PRO', 'APU'],
  B2: ['AC', 'EPA', 'WW', 'SQ', 'PAS', 'REV', 'PRO', 'APU'],
  B3: ['EPA', 'HI', 'EMP'],
  R3: ['EMP', 'EPA', 'WW', 'TO'],
}
