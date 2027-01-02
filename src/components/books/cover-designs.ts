/**
 * Cover artwork for the University Library: one cloth colour and one drawing per textbook, each taken from the
 * book's own subject. Everything is computed here as SVG path data in a 100 × 80 box, so the covers are
 * deterministic and need no image files.
 */

export interface CoverArt {
  /** Main strokes. */
  line: string[]
  /** Secondary structure (axes, grids, guides), drawn fainter. */
  faint?: string[]
  /** Solid marks: data points, nodes, arrowheads. */
  solid?: string[]
}

export interface CoverDesign {
  cloth: string
  art: CoverArt
}

type Point = [number, number]
const n1 = (v: number) => v.toFixed(1)
const path = (pts: Point[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${n1(x)} ${n1(y)}`).join(' ')
const closed = (pts: Point[]) => `${path(pts)}Z`
const curve = (f: (t: number) => Point, n = 80) => path(Array.from({ length: n + 1 }, (_, i) => f(i / n)))
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const circle = (x: number, y: number, r: number) => `M${n1(x - r)} ${n1(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const rect = (x: number, y: number, w: number, h: number) => `M${n1(x)} ${n1(y)}h${n1(w)}v${n1(h)}h${n1(-w)}Z`
/** Arrowhead with its tip at `to`, pointing away from `from`. */
const head = (from: Point, to: Point, size = 5) => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0])
  const wing = (d: number): Point => [to[0] - size * Math.cos(a + d), to[1] - size * Math.sin(a + d)]
  return closed([to, wing(0.42), wing(-0.42)])
}

// Linear algebra: the plane's lattice under a shear, with the two image basis vectors.
const linearAlgebra = (): CoverArt => {
  const at = (u: number, v: number): Point => [22 + 14 * u + 7 * v, 70 - 3 * u - 13 * v]
  const o = at(0, 0)
  const a = at(3, 0)
  const b = at(1, 4)
  return {
    faint: range(5).flatMap((i) => [path([at(i, 0), at(i, 4)]), path([at(0, i), at(4, i)])]),
    line: [path([o, a]), path([o, b]), path([a, at(4, 4), b])],
    solid: [head(o, a, 7), head(o, b, 7), circle(o[0], o[1], 2)],
  }
}

// Probability: a Galton board — pegs above the binomial histogram they produce.
const galton = (): CoverArt => {
  const pegs = range(5).flatMap((row) => range(row + 1).map((k) => circle(50 + (k - row / 2) * 12, 10 + row * 7.5, 1.3)))
  const counts = [1, 6, 15, 20, 15, 6, 1]
  return {
    solid: [...pegs, circle(50, 2.5, 2.4)],
    line: counts.map((c, i) => rect(9.5 + i * 12, 76 - c * 1.55, 9, c * 1.55)),
    faint: ['M4 76H96'],
  }
}

// Statistical inference: repeated confidence intervals around a fixed true value; one of them misses it.
const intervals = (): CoverArt => {
  const centres = [48, 56, 44, 52, 73, 47, 55, 45, 51]
  return {
    faint: ['M50 2V78'],
    line: centres.map((c, i) => {
      const y = 7 + i * 8.3
      return `M${c - 17} ${n1(y)}H${c + 17}M${c - 17} ${n1(y - 2.5)}v5M${c + 17} ${n1(y - 2.5)}v5`
    }),
    solid: centres.map((c, i) => circle(c, 7 + i * 8.3, c > 67 ? 3.4 : 1.8)),
  }
}

// Multivariable calculus: a wireframe surface with a peak and a saddle, in oblique projection.
const surface = (): CoverArt => {
  const z = (x: number, y: number) =>
    34 * Math.exp(-7 * ((x - 0.35) ** 2 + (y - 0.5) ** 2)) + 16 * Math.exp(-14 * ((x - 0.8) ** 2 + (y - 0.4) ** 2))
  const at = (x: number, y: number): Point => [5 + 66 * x + 24 * y, 74 - 24 * y - z(x, y)]
  return {
    line: range(9).map((i) => curve((t) => at(t, i / 8), 40)),
    faint: range(9).map((i) => curve((t) => at(i / 8, t), 24)),
  }
}

// Differential equations: the direction field of a logistic equation with three solution curves.
const directionField = (): CoverArt => {
  const slope = (y: number) => 3.2 * y * (1 - y)
  const px = (t: number) => 6 + 88 * t
  const py = (y: number) => 68 - 52 * y
  const ticks = range(9).flatMap((i) =>
    range(8).map((j) => {
      const t = (i + 0.5) / 9
      const y = -0.17 + j * 0.2
      const dx = 88
      const dy = -52 * slope(y) * 0.55
      const s = 3 / Math.hypot(dx, dy)
      return path([[px(t) - dx * s, py(y) - dy * s], [px(t) + dx * s, py(y) + dy * s]])
    }),
  )
  const solve = (y0: number) => curve((t) => [px(t), py(y0 / (y0 + (1 - y0) * Math.exp(-6 * t)))])
  return {
    faint: ticks,
    line: [solve(0.03), solve(0.22), curve((t) => [px(t), py(1 / (1 - 0.23 * Math.exp(-6 * t)))])],
  }
}

// Real analysis: a sequence entering, and staying inside, an epsilon band around its limit.
const epsilonBand = (): CoverArt => {
  const terms = range(15).map((i): Point => [10 + i * 5.9, 40 + ((i % 2 ? 1 : -1) * 36) / (1 + 0.45 * i)])
  return {
    faint: ['M5 40H96', 'M5 4V76', ...range(13).flatMap((i) => [`M${6 + i * 7} 30h4`, `M${6 + i * 7} 50h4`])],
    line: ['M52 12V68', ...terms.map(([x, y]) => `M${n1(x)} 40V${n1(y)}`)],
    solid: terms.map(([x, y]) => circle(x, y, 2.1)),
  }
}

// Linear programming: a hatched feasible polygon, parallel objective lines and the optimal vertex.
const feasibleRegion = (): CoverArt => ({
  faint: ['M10 2V72H98', ...range(8).map((i) => `M${18 + i * 5} ${n1(68 - i * 1.2)}L${30 + i * 5} ${n1(34 - i * 1.2)}`)],
  line: [closed([[10, 72], [10, 28], [34, 14], [66, 30], [76, 72]]), 'M40 2L98 31', 'M28 11L92 43'],
  solid: [circle(66, 30, 3.6), circle(10, 28, 1.8), circle(34, 14, 1.8), circle(76, 72, 1.8)],
})

// Convex optimization: tilted elliptical level sets with a zig-zagging subgradient path to the minimiser.
const descent = (): CoverArt => {
  const a = -0.5
  const at = (r: number, t: number): Point => {
    const u = 1.5 * r * Math.cos(2 * Math.PI * t)
    const v = 0.7 * r * Math.sin(2 * Math.PI * t)
    return [52 + u * Math.cos(a) - v * Math.sin(a), 40 + u * Math.sin(a) + v * Math.cos(a)]
  }
  const steps: Point[] = [[8, 34], [30, 70], [31, 38], [49, 54], [46, 39], [54, 44], [52, 40]]
  return {
    faint: [9, 18, 27, 36].map((r) => curve((t) => at(r, t))),
    line: [path(steps)],
    solid: [...steps.slice(0, -1).map(([x, y]) => circle(x, y, 1.8)), circle(52, 40, 3.2)],
  }
}

// Decisions under uncertainty: a decision tree — square choice, round chance nodes, triangular payoffs.
const decisionTree = (): CoverArt => {
  const leaves = [8, 24, 38, 54, 72]
  return {
    line: ['M16 40L46 20', 'M16 40L46 60', 'M16 40H4', ...[8, 24, 38].map((y) => `M46 20L84 ${y}`), ...[54, 72].map((y) => `M46 60L84 ${y}`), rect(11, 35, 10, 10)],
    solid: [circle(46, 20, 4), circle(46, 60, 4), ...leaves.map((y) => closed([[84, y], [93, y - 5], [93, y + 5]]))],
  }
}

// System dynamics: a stock with its inflow and outflow, closed by a reinforcing and a balancing loop.
const feedbackLoops = (): CoverArt => {
  const arc = (cx: number, from: number, to: number) =>
    curve((t) => {
      const a = from + (to - from) * t
      return [cx + 19 * Math.cos(a), 25 + 19 * Math.sin(a)]
    }, 40)
  const end = (cx: number, from: number, to: number) => {
    const p = (a: number): Point => [cx + 19 * Math.cos(a), 25 + 19 * Math.sin(a)]
    return head(p(to - (to - from) * 0.06), p(to), 6)
  }
  return {
    line: [arc(27, 0.5, 5.6), arc(73, 3.6, -2.2), rect(38, 57, 24, 17), 'M4 65.5H38', 'M62 65.5H96', 'M17 59l8 13M25 59l-8 13', 'M75 59l8 13M83 59l-8 13'],
    solid: [end(27, 0.5, 5.6), end(73, 3.6, -2.2), head([4, 65.5], [38, 65.5], 6), head([62, 65.5], [96, 65.5], 6)],
    faint: ['M22 25h10M27 20v10', 'M68 25h10'],
  }
}

// Financial engineering: simulated price paths spreading inside a square-root-of-time envelope.
const pricePaths = (): CoverArt => {
  let seed = 11
  const rand = () => (seed = (seed * 48271) % 2147483647) / 2147483647
  const walk = (drift: number) => {
    let y = 40
    return path(range(31).map((i): Point => [6 + i * 3, i ? (y += (rand() - 0.5) * 10 + drift) : y]).map(([x, v]) => [x, Math.min(77, Math.max(3, v))]))
  }
  const edge = (s: number) => curve((t) => [6 + 90 * t, 40 + s * 35 * Math.sqrt(t)])
  return {
    faint: [edge(1), edge(-1), 'M6 2V78', 'M6 40H96'],
    line: [walk(-0.7), walk(-0.15), walk(0.25), walk(0.75)],
    solid: [circle(6, 40, 3)],
  }
}

// Asset pricing and equilibrium: an Edgeworth box with tangent indifference curves and the price line.
const edgeworth = (): CoverArt => {
  const lower = (k: number) => curve((t) => {
    const x = 16 + 66 * t
    return [x, Math.min(73, 40 + k - 26 * Math.log((x - 2) / 48))]
  })
  const upper = (k: number) => curve((t) => {
    const x = 18 + 66 * t
    return [x, Math.max(7, 40 - k + 26 * Math.log((98 - x) / 48))]
  })
  return {
    faint: [lower(14), upper(14)],
    line: [rect(4, 4, 92, 72), lower(0), upper(0), 'M22 24.8L78 55.2'],
    solid: [circle(50, 40, 3.4), circle(22, 24.8, 2), circle(4, 76, 2.2), circle(96, 4, 2.2)],
  }
}

// Corporate finance: the capital stack as debt rises, under the U-shaped cost of capital.
const capitalStructure = (): CoverArt => {
  const debt = [4, 11, 18, 25, 32]
  return {
    line: [...debt.map((_, i) => rect(9 + i * 18, 38, 12, 38)), curve((t) => [8 + 84 * t, 24 - 20 * (1 - (2 * t - 1.1) ** 2) + 4])],
    solid: [...debt.map((d, i) => rect(9 + i * 18, 76 - d, 12, d)), circle(54.2, 8, 2.8)],
    faint: ['M4 76H96'],
  }
}

// Economics of choice: supply and demand crossing, with the surplus between them shaded.
const supplyDemand = (): CoverArt => ({
  faint: ['M10 2V74H98', 'M10 40H52V74', ...[16, 22, 28, 34].map((y) => `M10 ${y}H${n1(52 - (40 - y) * 1.35)}`), ...[46, 52, 58, 64].map((y) => `M10 ${y}H${n1(52 - (y - 40) * 1.35)}`)],
  line: [curve((t) => [18 + 68 * t, 14 + 52 * t + 9 * Math.sin(Math.PI * t) * (t < 0.5 ? 0.25 : -0.1)]), curve((t) => [18 + 68 * t, 66 - 52 * t])],
  solid: [circle(52, 40, 3.6)],
})

// The global economy: a globe with capital flows arcing between regions.
const globe = (): CoverArt => {
  const ellipse = (rx: number, ry: number, cy = 44) => curve((t) => [50 + rx * Math.cos(2 * Math.PI * t), cy + ry * Math.sin(2 * Math.PI * t)])
  const flow = (a: Point, b: Point, lift: number) => {
    const c: Point = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - lift]
    const at = (t: number): Point => [
      (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0],
      (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1],
    ]
    return { line: curve(at, 40), tip: head(at(0.92), b), from: circle(a[0], a[1], 2.4) }
  }
  const flows = [flow([27, 42], [71, 33], 44), flow([71, 33], [60, 62], -6), flow([60, 62], [27, 42], 4)]
  return {
    faint: [ellipse(16, 34), ellipse(2, 34), ellipse(34, 11), 'M19 30H81', 'M19 58H81'],
    line: [circle(50, 44, 34), ...flows.map((f) => f.line)],
    solid: flows.flatMap((f) => [f.tip, f.from]),
  }
}

// Econometrics: a scatter with its regression line and residuals, and the sampling distribution beside it.
const regression = (): CoverArt => {
  const fit = (x: number) => 66 - 0.62 * (x - 6)
  const data: Point[] = [[12, 70], [18, 50], [25, 61], [31, 42], [38, 55], [45, 32], [52, 45], [59, 26], [66, 38]]
  return {
    faint: ['M6 4V76H74', ...data.map(([x, y]) => `M${x} ${y}V${n1(fit(x))}`)],
    line: [`M6 ${n1(fit(6))}L72 ${n1(fit(72))}`, curve((t) => [76 + 20 * Math.exp(-(((t - 0.5) / 0.17) ** 2)), 4 + 72 * t]), 'M76 4V76'],
    solid: data.map(([x, y]) => circle(x, y, 2.4)),
  }
}

// Circuits: a source driving a resistor, capacitor and MOSFET stage, with its ground.
const circuit = (): CoverArt => ({
  line: [
    'M12 30V14H22l3 -6l6 12l6 -12l6 12l6 -12l3 6H62V26', // supply rail and series resistor
    circle(12, 40, 10),
    'M12 50V70H88',
    'M62 26H70V36', // drain
    'M70 36V54M65 36V54M50 45H65', // gate and channel
    'M70 54H62V70',
    'M62 14H88V34M80 34H96M80 42H96M88 42V70', // capacitor
    'M50 45V70',
    'M41 74H59M45 77H55M50 70V74', // ground
  ],
  faint: ['M12 34v5M9.5 36.5h5', 'M9.5 45h5'],
  solid: [circle(62, 14, 2.2), circle(62, 70, 2.2), circle(50, 70, 2.2), head([62, 54], [69, 54], 5)],
})

// AI agents: a planner in a loop with its tools and memory, branching into a decision graph.
const agentGraph = (): CoverArt => {
  const hub: Point = [32, 40]
  const tools: Point[] = [[10, 12], [50, 9], [8, 66], [42, 72]]
  const plan: [Point, Point][] = [
    [hub, [62, 40]],
    [[62, 40], [78, 20]],
    [[62, 40], [78, 60]],
    [[78, 20], [94, 8]],
    [[78, 20], [94, 30]],
    [[78, 60], [94, 50]],
    [[78, 60], [94, 72]],
  ]
  const ring = (t: number): Point => [hub[0] + 14 * Math.cos(2 * Math.PI * t), hub[1] + 14 * Math.sin(2 * Math.PI * t)]
  return {
    faint: [...tools.map((p) => path([hub, p])), path([tools[0], tools[1]]), path([tools[2], tools[3]])],
    line: [...plan.map(([a, b]) => path([a, b])), curve((t) => ring(0.08 + 0.84 * t), 48), ...tools.map(([x, y]) => rect(x - 4, y - 4, 8, 8))],
    solid: [circle(hub[0], hub[1], 6), head(ring(0.87), ring(0.92), 5.5), ...plan.map(([, [x, y]]) => circle(x, y, 2.8))],
  }
}

// Analog electronics: an op-amp with its feedback resistor, a small sine going in and a large one coming out.
const opAmp = (): CoverArt => {
  const wave = (x: number, amp: number, y: number) => curve((t) => [x + 22 * t, y - amp * Math.sin(4 * Math.PI * t)])
  return {
    line: [
      'M34 22L66 40L34 58Z',
      'M22 31H34M22 49H34M66 40H80',
      'M27 31V10H40l2 -5l4 10l4 -10l4 10l4 -10l2 5H74V40',
      wave(2, 3.5, 70),
      wave(74, 14, 64),
    ],
    faint: ['M2 70H24M74 64H96', 'M13 60V78M85 46V78', 'M22 49V62'],
    solid: [circle(27, 31, 2.2), circle(74, 40, 2.2), head([22, 49], [32, 49], 5), 'M38 30h5v1.6h-5zM38 49h5v1.6h-5zM39.7 47.3h1.6v5h-1.6z'],
  }
}

export const COVER_DESIGNS: Record<string, CoverDesign> = {
  UC01: { cloth: '#1f3a5f', art: linearAlgebra() },
  UC02: { cloth: '#5a2a3c', art: galton() },
  UC03: { cloth: '#1f4d45', art: intervals() },
  UC04: { cloth: '#6b3a1e', art: surface() },
  UC05: { cloth: '#3b2f63', art: directionField() },
  UC06: { cloth: '#2f3b45', art: epsilonBand() },
  UC07: { cloth: '#4a4a1f', art: feasibleRegion() },
  UC08: { cloth: '#6a2323', art: descent() },
  UC09: { cloth: '#14495a', art: decisionTree() },
  UC10: { cloth: '#2c4a2a', art: feedbackLoops() },
  UC11: { cloth: '#1c2447', art: pricePaths() },
  UC12: { cloth: '#4d2750', art: edgeworth() },
  UC13: { cloth: '#503a16', art: capitalStructure() },
  UC17: { cloth: '#7a3b2e', art: supplyDemand() },
  UC18: { cloth: '#123f6b', art: globe() },
  UC19: { cloth: '#3f2222', art: regression() },
  UC29: { cloth: '#0f4536', art: circuit() },
  UC31: { cloth: '#39431b', art: opAmp() },
  UC64: { cloth: '#262a33', art: agentGraph() },
}

/** A book without its own artwork yet: plain contour rings. */
export const FALLBACK_DESIGN: CoverDesign = {
  cloth: '#33302b',
  art: { line: [34, 25, 16, 7].map((r) => curve((t) => [50 + r * 1.35 * Math.cos(2 * Math.PI * t), 40 + r * Math.sin(2 * Math.PI * t)])) },
}
