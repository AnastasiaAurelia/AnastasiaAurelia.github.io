/**
 * UC10 chapter 5 / 6 — node and link layouts of the node-and-arrow figures (f5-2, f5-5, f5-7, f6-4). Pure data; the
 * geometry is in cld-geom.ts and the drawing in cld.tsx. The layouts are checked by __tests__/uc10-layout.test.ts.
 */
import type { GLink, GNode } from './cld-geom'

export interface Layout {
  w: number
  h: number
  nodes: GNode[]
  links: GLink[]
}

const R = 'c3' as const
const B = 'c4' as const

/* ───────────── f5-2: Facebook ───────────── */

export const FACEBOOK: Layout = {
  w: 640,
  h: 730,
  nodes: [
    { id: 'AU', x: 500, y: 420, lines: ['Active Users', '(millions)'], box: true, w: 150, h: 50, role: 'c1', bold: true },
    { id: 'JR', x: 130, y: 420, lines: [''], w: 30, h: 22 },
    { id: 'APP', x: 100, y: 200, lines: ['Appeal of Site'] },
    { id: 'FR', x: 270, y: 70, lines: ['Friends Already', 'on Site'] },
    { id: 'CS', x: 270, y: 135, lines: ['Content', 'Shared'] },
    { id: 'SP', x: 270, y: 205, lines: ['Product and', 'Marketing', 'Spending'] },
    { id: 'AL', x: 270, y: 285, lines: ['Ad Load'] },
    { id: 'PC', x: 270, y: 345, lines: ['Privacy', 'Concern'] },
    { id: 'AR', x: 560, y: 205, lines: ['Advertising', 'Revenue'] },
    { id: 'INV', x: 270, y: 520, lines: ['Invitations', 'and Tags'] },
    { id: 'PU', x: 270, y: 600, lines: ['Potential', 'Users'] },
    { id: 'CA', x: 270, y: 680, lines: ["Competitors'", 'Appeal'] },
    // drawn by the figure itself: the cloud (source of the Join Rate) and the flow's name
    { id: 'SRC', x: 45, y: 420, lines: [''], w: 56, h: 36 },
    { id: 'JRL', x: 78, y: 474, lines: ['Join Rate', '(millions', 'per year)'], bold: true },
  ],
  links: [
    { from: 'AU', to: 'INV', sign: '+', tag: { text: 'R1', role: R }, bend: 0 },
    { from: 'INV', to: 'JR', sign: '+' },
    { from: 'AU', to: 'FR', sign: '+', bend: 30 },
    { from: 'FR', to: 'APP', sign: '+', tag: { text: 'R2', role: R } },
    { from: 'APP', to: 'JR', sign: '+' },
    { from: 'AU', to: 'CS', sign: '+', bend: 50 },
    { from: 'CS', to: 'APP', sign: '+', tag: { text: 'R3', role: R } },
    { from: 'AU', to: 'AR', sign: '+' },
    { from: 'AR', to: 'SP', sign: '+', delay: true, signAt: 0.6 },
    { from: 'SP', to: 'APP', sign: '+', tag: { text: 'R4', role: R } },
    { from: 'AR', to: 'AL', sign: '+' },
    { from: 'AL', to: 'APP', sign: '−', tag: { text: 'B2', role: B } },
    { from: 'AU', to: 'PU', sign: '−', tag: { text: 'B1', role: B }, bend: -10 },
    { from: 'PU', to: 'JR', sign: '+', bend: -30 },
    { from: 'AU', to: 'PC', sign: '+', delay: true },
    { from: 'PC', to: 'APP', sign: '−', tag: { text: 'B3', role: B } },
    { from: 'AU', to: 'CA', sign: '+', delay: true, tag: { text: 'B4', role: B }, bend: -10 },
    { from: 'CA', to: 'JR', sign: '−', bend: -50 },
  ],
}

/**
 * f5-2 for narrow containers (288 wide): the same nodes and links, with the text wrapped to short lines so that three
 * columns fit: Appeal / the Join Rate valve on the left, the variables in the middle, Advertising Revenue and
 * Active Users on the right. The Join Rate pipe runs across the empty row at y = 420.
 */
export const FACEBOOK_NARROW: Layout = {
  w: 288,
  h: 740,
  nodes: [
    { id: 'AU', x: 248, y: 420, lines: ['Active', 'Users', '(millions)'], box: true, w: 72, h: 60, role: 'c1', bold: true, size: 12 },
    { id: 'JR', x: 94, y: 420, lines: [''], w: 30, h: 22 },
    { id: 'APP', x: 34, y: 205, lines: ['Appeal', 'of Site'], size: 12 },
    { id: 'SP', x: 140, y: 52, lines: ['Product and', 'Marketing', 'Spending'], size: 12 },
    { id: 'AL', x: 140, y: 135, lines: ['Ad Load'], size: 12 },
    { id: 'FR', x: 140, y: 205, lines: ['Friends', 'Already', 'on Site'], size: 12 },
    { id: 'CS', x: 140, y: 275, lines: ['Content', 'Shared'], size: 12 },
    { id: 'PC', x: 140, y: 345, lines: ['Privacy', 'Concern'], size: 12 },
    { id: 'AR', x: 246, y: 92, lines: ['Advertising', 'Revenue'], w: 78, size: 12 },
    { id: 'INV', x: 160, y: 515, lines: ['Invitations', 'and Tags'], size: 12 },
    { id: 'PU', x: 160, y: 595, lines: ['Potential', 'Users'], size: 12 },
    { id: 'CA', x: 160, y: 675, lines: ["Competitors'", 'Appeal'], size: 12 },
    // drawn by the figure itself: the cloud (source of the Join Rate) and the flow's name
    { id: 'SRC', x: 30, y: 420, lines: [''], w: 52, h: 34 },
    { id: 'JRL', x: 38, y: 472, lines: ['Join Rate', '(millions', 'per year)'], bold: true, size: 12 },
  ],
  links: [
    { from: 'AU', to: 'INV', sign: '+', tag: { text: 'R1', role: R }, bend: -8 },
    { from: 'INV', to: 'JR', sign: '+' },
    { from: 'AU', to: 'FR', sign: '+', bend: 20 },
    { from: 'FR', to: 'APP', sign: '+', tag: { text: 'R2', role: R } },
    { from: 'APP', to: 'JR', sign: '+' },
    { from: 'AU', to: 'CS', sign: '+', bend: 10 },
    { from: 'CS', to: 'APP', sign: '+', tag: { text: 'R3', role: R } },
    { from: 'AU', to: 'AR', sign: '+' },
    { from: 'AR', to: 'SP', sign: '+', delay: true, signAt: 0.72 },
    { from: 'SP', to: 'APP', sign: '+', tag: { text: 'R4', role: R } },
    { from: 'AR', to: 'AL', sign: '+' },
    { from: 'AL', to: 'APP', sign: '−', tag: { text: 'B2', role: B } },
    { from: 'AU', to: 'PU', sign: '−', bend: -36 },
    { from: 'PU', to: 'JR', sign: '+', tag: { text: 'B1', role: B }, bend: -40 },
    { from: 'AU', to: 'PC', sign: '+', delay: true },
    { from: 'PC', to: 'APP', sign: '−', signAt: 0.62, tag: { text: 'B3', role: B } },
    { from: 'AU', to: 'CA', sign: '+', delay: true, tag: { text: 'B4', role: B }, bend: -45 },
    { from: 'CA', to: 'JR', sign: '−', bend: -58 },
  ],
}

/* ───────────── f5-5: housing market ───────────── */

export const HOUSING_MARKET: Layout = {
  w: 560,
  h: 330,
  nodes: [
    { id: 'P', x: 100, y: 165, lines: ['Price'] },
    { id: 'D', x: 280, y: 55, lines: ['Demand for', 'Houses'] },
    { id: 'H', x: 460, y: 165, lines: ['Houses for Sale', '(unsold inventory)'] },
    { id: 'S', x: 280, y: 275, lines: ['Housing Starts'] },
  ],
  links: [
    { from: 'P', to: 'D', sign: '−', bend: 0 },
    { from: 'D', to: 'H', sign: '−', bend: 0 },
    { from: 'H', to: 'P', sign: '−' },
    { from: 'P', to: 'S', sign: '+' },
    { from: 'S', to: 'H', sign: '+', delay: true },
  ],
}

/** f5-5 for narrow containers (288 wide): the same four variables with Houses for Sale wrapped to four short lines. */
export const HOUSING_MARKET_NARROW: Layout = {
  w: 288,
  h: 310,
  nodes: [
    { id: 'P', x: 36, y: 150, lines: ['Price'], size: 12 },
    { id: 'D', x: 144, y: 38, lines: ['Demand for', 'Houses'], size: 12 },
    { id: 'H', x: 248, y: 150, lines: ['Houses', 'for Sale', '(unsold', 'inventory)'], size: 12 },
    { id: 'S', x: 112, y: 268, lines: ['Housing Starts'], size: 12 },
  ],
  links: [
    { from: 'P', to: 'D', sign: '−', bend: 0 },
    { from: 'D', to: 'H', sign: '−', bend: 0 },
    { from: 'H', to: 'P', sign: '−' },
    { from: 'P', to: 'S', sign: '+' },
    { from: 'S', to: 'H', sign: '+', delay: true },
  ],
}

/* ───────────── f5-7: housing bubble ───────────── */

export const HOUSING_BUBBLE: Layout = {
  w: 640,
  h: 470,
  nodes: [
    { id: 'DEM', x: 320, y: 50, lines: ['Demand for', 'Houses'] },
    { id: 'HFI', x: 560, y: 50, lines: ['Housing Finance', 'Industry'] },
    { id: 'EXP', x: 90, y: 140, lines: ['Expected', 'Appreciation'] },
    { id: 'CRE', x: 550, y: 175, lines: ['Credit', 'Availability'] },
    { id: 'PRI', x: 320, y: 235, lines: ['Real House', 'Price'] },
    { id: 'UNS', x: 90, y: 345, lines: ['Unsold', 'Inventory'] },
    { id: 'STA', x: 320, y: 420, lines: ['Housing', 'Starts'] },
    { id: 'FOR', x: 550, y: 345, lines: ['Foreclosures'] },
  ],
  links: [
    { from: 'PRI', to: 'EXP', sign: '+', delay: true, tag: { text: 'R1', role: R } },
    { from: 'EXP', to: 'DEM', sign: '+' },
    { from: 'PRI', to: 'CRE', sign: '+', delay: true, tag: { text: 'R2', role: R } },
    { from: 'CRE', to: 'DEM', sign: '+' },
    { from: 'DEM', to: 'HFI', sign: '+', delay: true, tag: { text: 'R3', role: R } },
    { from: 'HFI', to: 'CRE', sign: '+' },
    { from: 'PRI', to: 'DEM', sign: '−', tag: { text: 'B1', role: B } },
    { from: 'DEM', to: 'UNS', sign: '−', bend: 0, signAt: 0.7 },
    { from: 'UNS', to: 'PRI', sign: '−' },
    { from: 'PRI', to: 'STA', sign: '+', tag: { text: 'B2', role: B } },
    { from: 'STA', to: 'UNS', sign: '+', delay: true },
    { from: 'PRI', to: 'FOR', sign: '−', tag: { text: 'R4', role: R } },
    { from: 'FOR', to: 'UNS', sign: '+', signAt: 0.3, bend: 0 },
    { from: 'FOR', to: 'CRE', sign: '−', tag: { text: 'R5', role: R } },
  ],
}

/**
 * f5-7 for narrow containers (288 wide): three staggered columns (Expected Appreciation, Unsold Inventory on the
 * left; Demand, Price, Housing Starts in the middle; Housing Finance, Credit, Foreclosures on the right) so that
 * every link is a long diagonal or vertical with room for its sign, delay mark and loop tag.
 */
export const HOUSING_BUBBLE_NARROW: Layout = {
  w: 288,
  h: 560,
  nodes: [
    { id: 'HFI', x: 238, y: 34, lines: ['Housing', 'Finance', 'Industry'], size: 12 },
    { id: 'DEM', x: 130, y: 128, lines: ['Demand for', 'Houses'], size: 12 },
    { id: 'CRE', x: 238, y: 205, lines: ['Credit', 'Availability'], size: 12 },
    { id: 'EXP', x: 50, y: 225, lines: ['Expected', 'Appreciation'], size: 12 },
    { id: 'PRI', x: 144, y: 305, lines: ['Real House', 'Price'], size: 12 },
    { id: 'UNS', x: 50, y: 425, lines: ['Unsold', 'Inventory'], size: 12 },
    { id: 'FOR', x: 238, y: 425, lines: ['Foreclosures'], size: 12 },
    { id: 'STA', x: 144, y: 515, lines: ['Housing', 'Starts'], size: 12 },
  ],
  links: [
    { from: 'PRI', to: 'EXP', sign: '+', delay: true },
    { from: 'EXP', to: 'DEM', sign: '+', tag: { text: 'R1', role: R } },
    { from: 'PRI', to: 'CRE', sign: '+', delay: true, tag: { text: 'R2', role: R }, tagAt: 0.62 },
    { from: 'CRE', to: 'DEM', sign: '+' },
    { from: 'DEM', to: 'HFI', sign: '+', delay: true },
    { from: 'HFI', to: 'CRE', sign: '+', tag: { text: 'R3', role: R } },
    { from: 'PRI', to: 'DEM', sign: '−', tag: { text: 'B1', role: B }, tagAt: 0.3, tagSide: -1 },
    { from: 'DEM', to: 'UNS', sign: '−', signAt: 0.7 },
    { from: 'UNS', to: 'PRI', sign: '−' },
    { from: 'PRI', to: 'STA', sign: '+', signAt: 0.3, tag: { text: 'B2', role: B } },
    { from: 'STA', to: 'UNS', sign: '+', delay: true },
    { from: 'PRI', to: 'FOR', sign: '−', tag: { text: 'R4', role: R } },
    { from: 'FOR', to: 'UNS', sign: '+', signAt: 0.22 },
    { from: 'FOR', to: 'CRE', sign: '−', tag: { text: 'R5', role: R } },
  ],
}

/* ───────────── f6-4: pump maintenance network ───────────── */

export const PUMP_LAYOUT: Layout = {
  w: 700,
  h: 520,
  nodes: [
    { id: '0', x: 110, y: 120, lines: ['Reserve'], box: true, w: 130, h: 76, role: 'c1' },
    { id: '1', x: 350, y: 265, lines: ['Running'], box: true, w: 130, h: 76, role: 'c1' },
    { id: '2', x: 590, y: 120, lines: ['In PM'], box: true, w: 130, h: 76, role: 'c1' },
    { id: '3', x: 350, y: 440, lines: ['Broken'], box: true, w: 130, h: 76, role: 'c1' },
    { id: '4', x: 110, y: 440, lines: ['Under Repair'], box: true, w: 130, h: 76, role: 'c1' },
  ],
  // order = PUMP_FLOWS in math-ch06.ts
  links: [
    { from: '0', to: '1', bend: 34, valve: true, label: { lines: ['Putting in Service'], dx: 14, dy: -30, anchor: 'start' } },
    { from: '1', to: '0', bend: 34, valve: true, label: { lines: ['Putting in Reserve'], dx: -14, dy: 34, anchor: 'end' } },
    { from: '0', to: '2', valve: true, label: { lines: ['Reserve Sent to PM'], dx: 0, dy: -26, anchor: 'middle' } },
    { from: '1', to: '2', bend: -34, valve: true, label: { lines: ['Take Down for PM'], dx: 8, dy: -32, anchor: 'start' } },
    { from: '2', to: '1', bend: -34, valve: true, label: { lines: ['Return to Service', 'from PM'], dx: 14, dy: 38, anchor: 'start' } },
    { from: '1', to: '3', valve: true, label: { lines: ['Break Down Rate'], dx: 14, dy: 0, anchor: 'start' } },
    { from: '3', to: '4', valve: true, label: { lines: ['Repair Starts'], dx: 0, dy: -28, anchor: 'middle' } },
    { from: '4', to: '1', bend: 0, valve: true, label: { lines: ['Return to Service', 'from Repair'], dx: -8, dy: -20, anchor: 'end' } },
    { from: '4', to: '0', valve: true, label: { lines: ['Return to Reserve', 'from Repair'], dx: 14, dy: 0, anchor: 'start' } },
  ],
}

/**
 * f6-4 / i6-2 for narrow containers (288 wide): the same five stocks and nine pipes in a ring. The pipes carry numbers
 * 1–9 (order of PUMP_LAYOUT.links); their names and live values are listed in a key under the drawing.
 */
export const PUMP_NARROW: Layout = {
  w: 288,
  h: 560,
  nodes: [
    { id: '0', x: 52, y: 92, lines: ['Reserve'], box: true, w: 96, h: 66, role: 'c1' },
    { id: '1', x: 144, y: 282, lines: ['Running'], box: true, w: 96, h: 66, role: 'c1' },
    { id: '2', x: 236, y: 92, lines: ['In PM'], box: true, w: 96, h: 66, role: 'c1' },
    { id: '3', x: 236, y: 472, lines: ['Broken'], box: true, w: 96, h: 66, role: 'c1' },
    { id: '4', x: 52, y: 472, lines: ['Under Repair'], box: true, w: 96, h: 66, role: 'c1' },
  ],
  links: [
    { from: '0', to: '1', bend: 26, valve: true },
    { from: '1', to: '0', bend: 26, valve: true },
    { from: '0', to: '2', valve: true },
    { from: '1', to: '2', bend: -26, valve: true },
    { from: '2', to: '1', bend: -26, valve: true },
    { from: '1', to: '3', valve: true },
    { from: '3', to: '4', valve: true },
    { from: '4', to: '1', bend: 0, valve: true },
    { from: '4', to: '0', valve: true },
  ],
}

/**
 * f10-1 for narrow containers (288 wide): the Bass diagram drawn with the symbols of its labels (P, A, AR, AA, AW, SC,
 * CA, PCA, a, i, c, N); the full names and equations are listed in a key under the drawing.
 */
export const BASS_NARROW: Layout = {
  w: 288,
  h: 510,
  nodes: [
    { id: 'a', x: 226, y: 36, lines: ['a'], size: 14, bold: true, role: 'muted' },
    { id: 'AA', x: 144, y: 95, lines: ['AA'], size: 14, bold: true },
    { id: 'P', x: 38, y: 200, lines: ['P'], box: true, w: 52, h: 40, role: 'c1', bold: true, size: 14 },
    { id: 'A', x: 250, y: 200, lines: ['A'], box: true, w: 52, h: 40, role: 'c1', bold: true, size: 14 },
    { id: 'AR', x: 144, y: 200, lines: [''], w: 24, h: 22 },
    { id: 'AW', x: 144, y: 292, lines: ['AW'], size: 14, bold: true },
    { id: 'PCA', x: 240, y: 300, lines: ['PCA'], size: 14, bold: true },
    { id: 'i', x: 90, y: 372, lines: ['i'], size: 14, bold: true, role: 'muted' },
    { id: 'CA', x: 192, y: 372, lines: ['CA'], size: 14, bold: true },
    { id: 'N', x: 258, y: 388, lines: ['N'], size: 14, bold: true, role: 'muted' },
    { id: 'SC', x: 58, y: 432, lines: ['SC'], size: 14, bold: true },
    { id: 'c', x: 26, y: 482, lines: ['c'], size: 14, bold: true, role: 'muted' },
  ],
  links: [
    { from: 'a', to: 'AA', sign: '+' },
    { from: 'P', to: 'AA', sign: '+', signAt: 0.3 },
    { from: 'AA', to: 'AR', sign: '+' },
    { from: 'i', to: 'AW', sign: '+' },
    { from: 'P', to: 'AW', sign: '+', signAt: 0.3 },
    { from: 'AW', to: 'AR', sign: '+', role: 'c1', width: 2.4 },
    { from: 'PCA', to: 'AW', sign: '+' },
    { from: 'CA', to: 'AW', sign: '+', role: 'c1', width: 2.4 },
    { from: 'P', to: 'SC', sign: '+' },
    { from: 'c', to: 'SC', sign: '+' },
    { from: 'SC', to: 'CA', sign: '+' },
    { from: 'PCA', to: 'CA', sign: '+', role: 'c1', width: 2.4 },
    { from: 'A', to: 'PCA', sign: '+', role: 'c1', width: 2.4 },
    { from: 'N', to: 'PCA', sign: '−' },
  ],
}

/* ───────────── f5-1 (right panel): two small loops ───────────── */

export const CHICKENS: Layout = {
  w: 520,
  h: 235,
  nodes: [
    { id: 'ROAD', x: 75, y: 110, lines: ['Road', 'Crossings'] },
    { id: 'CH', x: 260, y: 110, lines: ['Chickens'] },
    { id: 'EG', x: 445, y: 110, lines: ['Eggs'] },
  ],
  links: [
    { from: 'CH', to: 'EG', sign: '+', bend: -56 },
    { from: 'EG', to: 'CH', sign: '+', bend: -56 },
    { from: 'CH', to: 'ROAD', sign: '+', bend: 56 },
    { from: 'ROAD', to: 'CH', sign: '−', bend: 56 },
  ],
}

/** f5-1 for narrow containers: a column Eggs / Chickens / Road Crossings, each loop drawn as two arcs round its marker. */
export const CHICKENS_NARROW: Layout = {
  w: 288,
  h: 300,
  nodes: [
    { id: 'EG', x: 100, y: 36, lines: ['Eggs'] },
    { id: 'CH', x: 100, y: 150, lines: ['Chickens'] },
    { id: 'ROAD', x: 100, y: 264, lines: ['Road', 'Crossings'] },
  ],
  links: [
    { from: 'CH', to: 'EG', sign: '+', bend: -70 },
    { from: 'EG', to: 'CH', sign: '+', bend: -70 },
    { from: 'CH', to: 'ROAD', sign: '+', bend: 70 },
    { from: 'ROAD', to: 'CH', sign: '−', bend: 70 },
  ],
}

/* ───────────── i5-2 (side panel): the goal-seeking loop with a perception delay ───────────── */

export const DELAY_LOOP: Layout = {
  w: 290,
  h: 200,
  nodes: [
    { id: 'X', x: 70, y: 40, lines: ['x (true stock)'] },
    { id: 'P', x: 220, y: 40, lines: ['P (perceived)'] },
    { id: 'GAP', x: 145, y: 160, lines: ['Gap = G − P'] },
  ],
  links: [
    { from: 'X', to: 'P', sign: '+', delay: true, signAt: 0.55 },
    { from: 'P', to: 'GAP', sign: '−' },
    { from: 'GAP', to: 'X', sign: '+' },
  ],
}
