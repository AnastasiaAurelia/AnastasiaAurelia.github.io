/**
 * UC10 f5-6 — schematic reference-mode sketches for the housing bubble. Every curve is a piecewise-linear path
 * through the key points below (year, value). Only the 80 percent price rise 1998 → 2006 comes from the chapter; all
 * other values are illustrative (the figure says so).
 */

export type KeyPoints = readonly (readonly [number, number])[]

export const SKETCH_YEARS: [number, number] = [1992, 2016]
export const PRICE_PEAK_YEAR = 2006

/** Real House Price index, 1998 = 100; 80 percent higher in 2006. */
export const PRICE: KeyPoints = [[1992, 88], [1996, 93], [1998, 100], [2002, 128], [2006, 180], [2009, 140], [2012, 112], [2016, 120]]
/** Expected appreciation, percent per year. */
export const EXPECTED: KeyPoints = [[1992, 2], [1998, 2.5], [2002, 6], [2005, 10], [2007, 0], [2009, -5], [2012, -2], [2016, 1]]
/** Credit availability index, 1 = normal. */
export const CREDIT: KeyPoints = [[1992, 1], [1998, 1], [2002, 1.3], [2005, 1.6], [2008, 0.9], [2010, 0.6], [2016, 0.8]]
/** Housing starts and foreclosures on one scale (million houses per year, illustrative). */
export const STARTS: KeyPoints = [[1992, 1.2], [1998, 1.5], [2005, 2.1], [2009, 0.6], [2012, 0.6], [2016, 1.1]]
export const FORECLOSURES: KeyPoints = [[1992, 0.2], [2006, 0.25], [2007, 0.5], [2009, 1.8], [2012, 1.4], [2016, 0.5]]
/** Unsold inventory (illustrative units): low, then skyrocketing after 2006. */
export const INVENTORY: KeyPoints = [[1992, 1], [2004, 0.8], [2006, 1.2], [2008, 3.5], [2010, 4], [2016, 1.8]]
/** Housing finance industry (thousand workers). */
export const INDUSTRY: KeyPoints = [[1992, 200], [1998, 230], [2006, 420], [2008, 350], [2012, 230], [2016, 230]]

/** Linear interpolation through key points; outside the range the end value is held. */
export function valueAt(pts: KeyPoints, year: number): number {
  if (year <= pts[0][0]) return pts[0][1]
  for (let i = 1; i < pts.length; i++) {
    const [x1, y1] = pts[i]
    if (year <= x1) {
      const [x0, y0] = pts[i - 1]
      return y0 + ((y1 - y0) * (year - x0)) / (x1 - x0)
    }
  }
  return pts[pts.length - 1][1]
}

export const peakOf = (pts: KeyPoints): { year: number; value: number } => {
  let best = { year: pts[0][0], value: pts[0][1] }
  for (const [year, value] of pts) if (value > best.value) best = { year, value }
  return best
}
