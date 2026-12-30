/**
 * UC10 chapters 11–12 — node and link layouts of the causal loop diagrams f11-2 (learning curve loop in the VCR
 * model) and f12-1 (the six loops of the closed model). Pure data; geometry in cld-geom.ts, drawing in cld.tsx; the
 * layouts are checked by __tests__/uc10-layout-b.test.ts.
 */
import type { GLink, GNode } from './cld-geom'
import type { Layout } from './cld-data'

const R2 = 'c1' as const
const R1 = 'c2' as const
const B1 = 'c3' as const
const B2 = 'c4' as const

/* ───────────── f11-2 ───────────── */

export const LEARNING_LOOP: Layout = {
  w: 800,
  h: 690,
  nodes: [
    { id: 'PR', x: 120, y: 215, lines: ['Purchase', 'Rate'], bold: true },
    { id: 'CE', x: 290, y: 70, lines: ['Cumulative', 'Experience'] },
    { id: 'UC', x: 520, y: 60, lines: ['Unit Cost'] },
    { id: 'PRI', x: 700, y: 150, lines: ['Price'] },
    { id: 'FWA', x: 710, y: 290, lines: ['Fraction Willing', 'to Adopt'] },
    { id: 'M', x: 690, y: 430, lines: ['Population', 'Willing M'] },
    { id: 'P', x: 570, y: 545, lines: ['Potential', 'Adopters P'] },
    { id: 'AR', x: 380, y: 610, lines: ['Adoption', 'Rate'] },
    { id: 'A', x: 190, y: 540, lines: ['Adopters A'], box: true, role: 'c1', bold: true },
    { id: 'DB', x: 95, y: 400, lines: ['Desired', 'Installed Base'] },
    { id: 'IB', x: 320, y: 330, lines: ['Installed', 'Base B'], box: true, role: 'c1', bold: true },
    { id: 'RET', x: 410, y: 200, lines: ['Retirements'] },
  ],
  links: [
    // R2: the learning curve loop (thick, c1)
    { from: 'PR', to: 'CE', sign: '+', role: R2, width: 3 },
    { from: 'CE', to: 'UC', sign: '−', role: R2, width: 3 },
    { from: 'UC', to: 'PRI', sign: '+', role: R2, width: 3 },
    { from: 'PRI', to: 'FWA', sign: '−', role: R2, width: 3 },
    { from: 'FWA', to: 'M', sign: '+', role: R2, width: 3 },
    { from: 'M', to: 'P', sign: '+', role: R2, width: 3 },
    { from: 'P', to: 'AR', sign: '+', role: R2, width: 3 },
    { from: 'AR', to: 'A', sign: '+', role: R2, width: 3, bend: 24 },
    { from: 'A', to: 'DB', sign: '+', role: R2, width: 3 },
    { from: 'DB', to: 'PR', sign: '+', role: R2, width: 3 },
    // R1 word of mouth and B1 market saturation
    { from: 'A', to: 'AR', sign: '+', role: R1, bend: 24 },
    { from: 'A', to: 'P', sign: '−', role: B1, width: 2.2, bend: 0 },
    // B2 installed base adjustment, retirements
    { from: 'PR', to: 'IB', sign: '+', role: B2, width: 2.2, bend: 20 },
    { from: 'IB', to: 'PR', sign: '−', role: B2, width: 2.2, bend: 20 },
    { from: 'IB', to: 'RET', sign: '+', role: 'muted', width: 2, delay: true, signAt: 0.65 },
    { from: 'RET', to: 'PR', sign: '+', role: 'muted', width: 2 },
  ],
}

/**
 * f11-3 for narrow containers (288 wide): the same twelve variables as short symbols on an oval, so that every link
 * has room for its sign. The symbols are explained in a key under the drawing (see ch11.tsx).
 */
export const LEARNING_LOOP_NARROW: Layout = {
  w: 288,
  h: 470,
  nodes: [
    { id: 'PR', x: 46, y: 172, lines: ['PR'], bold: true, size: 14 },
    { id: 'CE', x: 88, y: 82, lines: ['CE'], size: 14 },
    { id: 'UC', x: 147, y: 50, lines: ['UC'], size: 14 },
    { id: 'PRI', x: 206, y: 89, lines: ['Price'], size: 14 },
    { id: 'FWA', x: 240, y: 184, lines: ['FWA'], size: 14 },
    { id: 'M', x: 238, y: 298, lines: ['M'], size: 14 },
    { id: 'P', x: 200, y: 388, lines: ['P'], size: 14 },
    { id: 'AR', x: 141, y: 420, lines: ['AR'], size: 14 },
    { id: 'A', x: 82, y: 381, lines: ['A'], box: true, w: 34, h: 28, role: 'c1', bold: true, size: 14 },
    { id: 'DB', x: 46, y: 286, lines: ['DB'], size: 14 },
    { id: 'IB', x: 122, y: 262, lines: ['B'], box: true, w: 34, h: 28, role: 'c1', bold: true, size: 14 },
    { id: 'RET', x: 120, y: 150, lines: ['Ret'], size: 14 },
  ],
  links: [
    { from: 'PR', to: 'CE', sign: '+', role: R2, width: 3 },
    { from: 'CE', to: 'UC', sign: '−', role: R2, width: 3 },
    { from: 'UC', to: 'PRI', sign: '+', role: R2, width: 3 },
    { from: 'PRI', to: 'FWA', sign: '−', role: R2, width: 3 },
    { from: 'FWA', to: 'M', sign: '+', role: R2, width: 3 },
    { from: 'M', to: 'P', sign: '+', role: R2, width: 3 },
    { from: 'P', to: 'AR', sign: '+', role: R2, width: 3 },
    { from: 'AR', to: 'A', sign: '+', role: R2, width: 3, bend: 20 },
    { from: 'A', to: 'DB', sign: '+', role: R2, width: 3 },
    { from: 'DB', to: 'PR', sign: '+', role: R2, width: 3 },
    { from: 'A', to: 'AR', sign: '+', role: R1, bend: 20 },
    { from: 'A', to: 'P', sign: '−', role: B1, width: 2.2, bend: 0 },
    { from: 'PR', to: 'IB', sign: '+', role: B2, width: 2.2, bend: 18 },
    { from: 'IB', to: 'PR', sign: '−', role: B2, width: 2.2, bend: 18 },
    { from: 'IB', to: 'RET', sign: '+', role: 'muted', width: 2, delay: true, signAt: 0.65 },
    { from: 'RET', to: 'PR', sign: '+', role: 'muted', width: 2 },
  ],
}

/**
 * f12-1 for narrow containers (288 wide): thirteen variables as short symbols on an oval (the R2 ring) with the
 * Installed base B and Retirements R inside. The symbols are explained in a key under the drawing (see ch12.tsx).
 */
export const CLOSED_LOOPS_NARROW: Layout = {
  w: 288,
  h: 570,
  nodes: [
    { id: 'A', x: 66, y: 78, lines: ['A'], box: true, w: 34, h: 28, role: 'c1', bold: true, size: 14 },
    { id: 'Bd', x: 148, y: 40, lines: ['Bd'], size: 14 },
    { id: 'Gap', x: 222, y: 98, lines: ['Gap'], size: 14 },
    { id: 'PU', x: 252, y: 215, lines: ['PU'], bold: true, size: 14 },
    { id: 'E', x: 248, y: 350, lines: ['E'], box: true, w: 34, h: 28, role: 'c1', bold: true, size: 14 },
    { id: 'UC', x: 214, y: 470, lines: ['UC'], size: 14 },
    { id: 'PRI', x: 152, y: 536, lines: ['Price'], size: 14 },
    { id: 'FWA', x: 92, y: 505, lines: ['FWA'], size: 14 },
    { id: 'M', x: 48, y: 410, lines: ['M'], size: 14 },
    { id: 'P', x: 34, y: 290, lines: ['P'], size: 14 },
    { id: 'AR', x: 36, y: 170, lines: ['AR'], size: 14 },
    { id: 'B', x: 140, y: 345, lines: ['B'], box: true, w: 34, h: 28, role: 'c1', bold: true, size: 14 },
    { id: 'R', x: 140, y: 205, lines: ['R'], size: 14 },
  ],
  links: [
    { from: 'A', to: 'Bd', sign: '+', role: R2, width: 3 },
    { from: 'Bd', to: 'Gap', sign: '+', role: R2, width: 3 },
    { from: 'Gap', to: 'PU', sign: '+', role: R2, width: 3 },
    { from: 'PU', to: 'E', sign: '+', role: R2, width: 3 },
    { from: 'E', to: 'UC', sign: '−', role: R2, width: 3 },
    { from: 'UC', to: 'PRI', sign: '+', role: R2, width: 3 },
    { from: 'PRI', to: 'FWA', sign: '−', role: R2, width: 3 },
    { from: 'FWA', to: 'M', sign: '+', role: R2, width: 3 },
    { from: 'M', to: 'P', sign: '+', role: R2, width: 3 },
    { from: 'P', to: 'AR', sign: '+', role: R2, width: 3 },
    { from: 'AR', to: 'A', sign: '+', role: R2, width: 3, bend: 20 },
    { from: 'A', to: 'AR', sign: '+', role: 'c3', bend: 20 },
    { from: 'A', to: 'P', sign: '−', role: 'c2', width: 2.2, bend: -40 },
    { from: 'B', to: 'Gap', sign: '−', role: 'c2', width: 2.2, signAt: 0.5, bend: -34 },
    { from: 'PU', to: 'B', sign: '+', role: 'c2', width: 2.2 },
    { from: 'B', to: 'R', sign: '+', role: 'c3', width: 2.2, bend: 40 },
    { from: 'R', to: 'B', sign: '−', role: 'c2', width: 2.2, bend: 40 },
    { from: 'R', to: 'PU', sign: '+', role: 'c3', width: 2.2, delay: true, signAt: 0.6 },
  ],
}

/* ───────────── f12-1 ───────────── */

export const CLOSED_LOOPS: Layout = {
  w: 840,
  h: 700,
  nodes: [
    { id: 'A', x: 230, y: 110, lines: ['Adopters A'], box: true, role: 'c1', bold: true },
    { id: 'Bd', x: 420, y: 60, lines: ['Desired', 'base Bd'] },
    { id: 'Gap', x: 610, y: 100, lines: ['Gap', '(Bd − B)'] },
    { id: 'PU', x: 740, y: 215, lines: ['Purchases'], bold: true },
    { id: 'E', x: 760, y: 370, lines: ['Cumulative', 'experience E'], box: true, role: 'c1', bold: true },
    { id: 'UC', x: 660, y: 500, lines: ['Unit cost'] },
    { id: 'PRI', x: 490, y: 580, lines: ['Price'] },
    { id: 'FWA', x: 310, y: 570, lines: ['Fraction', 'willing'] },
    { id: 'M', x: 150, y: 490, lines: ['Willing', 'population M'] },
    { id: 'P', x: 80, y: 340, lines: ['Potential', 'adopters P'] },
    { id: 'AR', x: 90, y: 200, lines: ['Adoption', 'rate'] },
    { id: 'B', x: 560, y: 340, lines: ['Installed', 'base B'], box: true, role: 'c1', bold: true },
    { id: 'R', x: 400, y: 215, lines: ['Retirements', 'R'] },
  ],
  links: [
    // R2: the 11-node cycle (thick, c1); the two minus signs are circled by the figure
    { from: 'A', to: 'Bd', sign: '+', role: R2, width: 3 },
    { from: 'Bd', to: 'Gap', sign: '+', role: R2, width: 3 },
    { from: 'Gap', to: 'PU', sign: '+', role: R2, width: 3 },
    { from: 'PU', to: 'E', sign: '+', role: R2, width: 3 },
    { from: 'E', to: 'UC', sign: '−', role: R2, width: 3 },
    { from: 'UC', to: 'PRI', sign: '+', role: R2, width: 3 },
    { from: 'PRI', to: 'FWA', sign: '−', role: R2, width: 3 },
    { from: 'FWA', to: 'M', sign: '+', role: R2, width: 3 },
    { from: 'M', to: 'P', sign: '+', role: R2, width: 3 },
    { from: 'P', to: 'AR', sign: '+', role: R2, width: 3 },
    { from: 'AR', to: 'A', sign: '+', role: R2, width: 3, bend: 22 },
    // R1 and B1
    { from: 'A', to: 'AR', sign: '+', role: 'c3', bend: 22 },
    { from: 'A', to: 'P', sign: '−', role: 'c2', width: 2.2 },
    // B2, B3, R3
    { from: 'B', to: 'Gap', sign: '−', role: 'c2', width: 2.2, signAt: 0.35 },
    { from: 'PU', to: 'B', sign: '+', role: 'c2', width: 2.2 },
    { from: 'B', to: 'R', sign: '+', role: 'c3', width: 2.2, bend: 22 },
    { from: 'R', to: 'B', sign: '−', role: 'c2', width: 2.2, bend: 22 },
    { from: 'R', to: 'PU', sign: '+', role: 'c3', width: 2.2, delay: true, signAt: 0.6 },
  ],
}

export const LOOP_COLOURS = { R2, R1, B1, B2 }
export type { GNode, GLink }
