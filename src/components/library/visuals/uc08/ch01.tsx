import { useEffect, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, niceTicks } from '@/components/long-form/chart-kit'
import { contourSegments } from '@/components/library/contour'
import { ActionButton, Arrow, ButtonRow, DragPoint, LegendItem, ParamPlot, Plane, PlaneText, Poly, PolyLine, Ring, StrictSliderField, fmt, fmtTrim, type Vec2 } from '@/components/library/viz-kit'
import { Curve, HLine, type Pt } from '@/components/library/plot-kit'
import { CLine, Fig, Guide, LegendList, Lines, LogPlot, Panel, PanelGrid, PointFields, SDot, Segments, SegToggle, SquareMark, StarMark, ticks } from './shared'
import {
  F11_CROSS,
  F11_VERTICES,
  F12_SLOPES,
  F13,
  I11_DEFAULTS,
  I11_FSTAR,
  I11_G,
  I11_LEVELS,
  I11_WINDOW,
  I11_XSTAR,
  I12_DEFAULTS,
  I12_LINE_DIST,
  I12_MAX_PROJECTIONS,
  I12_WINDOW,
  PWL_G,
  f12Level,
  f13,
  f13Step,
  i11Active,
  i11Creases,
  i11F,
  i11Run,
  i12Chord,
  i12Path,
  i12Ratio,
  i12Relation,
  pwlAllRuns,
  pwlAsymptote,
  rayInBox,
  type I11Rule,
} from './math-ch01'
import { dec, logClamp, sig } from './math-shared'

const SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

/* ───────────────────────── f1-1 ───────────────────────── */

function F11() {
  const graph = F11_VERTICES
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="A convex piecewise-linear function and its subgradients: one tangent at a smooth point, a fan of supporting lines at each corner."
      note="The solid polyline is f(x) = max{−x, x/2, 2x − 3}. At the corners x = 0 and x = 2 every line in the shaded fan supports the graph, so the subdifferentials are the intervals [−1, 1/2] and [1/2, 2]; at the smooth point x = 1 only the tangent supports it. The dotted line of slope 0.6 through (0, 0) crosses above the graph (for example at x = 1, where 0.6 > f(1) = 0.5), and 0 ∈ ∂f(0) certifies that x = 0 is the minimizer."
    >
      <Plane
        x={[-2, 4]}
        y={[-1.5, 5]}
        tickStep={1}
        axisLabels={['x', 'y']}
        maxHeight={560}
        label="Graph of f(x) = max{−x, x/2, 2x − 3} with corners at (0, 0) and (2, 1). A shaded fan of supporting lines with slopes from −1 to 1/2 at (0, 0), a fan with slopes from 1/2 to 2 at (2, 1), the tangent of slope 1/2 at x = 1, and a dotted line of slope 0.6 through the origin that rises above the graph."
      >
        <Poly pts={[[0, 0], [-2, -1], [-2, 2]]} series="lib-c2" opacity={0.15} width={0} />
        <Poly pts={[[0, 0], [4, 2], [4, -4]]} series="lib-c2" opacity={0.15} width={0} />
        <Poly pts={[[2, 1], [4, 2], [4, 5]]} series="lib-c2" opacity={0.15} width={0} />
        <Poly pts={[[2, 1], [-2, -1], [-2, -7]]} series="lib-c2" opacity={0.15} width={0} />
        {[-1, 0.5].map((s) => (
          <CLine key={`a${s}`} p={[0, 0]} d={[1, s]} series="lib-c2" width={1.25} />
        ))}
        <CLine p={[0, 0]} d={[1, -0.25]} series="lib-c2" width={1.25} dash="6 5" />
        {[0.5, 2].map((s) => (
          <CLine key={`b${s}`} p={[2, 1]} d={[1, s]} series="lib-c2" width={1.25} />
        ))}
        <CLine p={[2, 1]} d={[1, 1.25]} series="lib-c2" width={1.25} dash="6 5" />
        <CLine p={[0, 0]} d={[1, 0.6]} series="lib-c4" width={2} dash="2 4" />
        <PolyLine pts={graph} series="lib-c1" width={2.5} />
        <PolyLine pts={[[0.4, 0.2], [1.6, 0.8]]} series="lib-c3" width={3.5} />
        <PolyLine pts={[[1, 0.5], [1, 0.6]]} series="lib-c4" width={2.5} />
        <SDot at={[1, 0.6]} series="lib-c4" r={3.5} />
        <SDot at={[0, 0]} series="lib-c1" r={5} />
        <SDot at={[2, 1]} series="lib-c1" r={5} />
        <SDot at={[1, 0.5]} series="lib-c3" r={5} />
        <PlaneText at={[0, -0.6]} anchor="middle" className="fill-ink text-[12px]">∂f(0) = [−1, 1/2]</PlaneText>
        <PlaneText at={[2.3, 0.4]} anchor="start" offset={[0, 0]} className="fill-ink text-[12px]">∂f(2) = [1/2, 2]</PlaneText>
        <PlaneText at={[1, 1]} anchor="middle" className="fill-ink text-[12px]">∂f(1) = {'{1/2}'}</PlaneText>
        <PlaneText at={[3, 1.8]} anchor="middle" offset={[0, 30]} series="lib-c4">slope 0.6 is not a subgradient at 0</PlaneText>
        <PlaneText at={[0, 0]} anchor="end" offset={[-10, 16]} className="fill-ink text-[12px]">minimizer, f⋆ = 0</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">graph of f: corners (0, 0) and (2, 1), f(−2) = 2, f(4) = 5</LegendItem>
        <LegendItem series="lib-c2">shaded fans of supporting lines (solid edges: slopes −1, 1/2 at x = 0 and 1/2, 2 at x = 2; dashed: interior examples of slope −0.25 and 1.25)</LegendItem>
        <LegendItem series="lib-c3">the tangent at x = 1 (slope 1/2, drawn on 0.4 ≤ x ≤ 1.6)</LegendItem>
        <LegendItem series="lib-c4">dotted: slope 0.6 through (0, 0) rises above the graph on 0 &lt; x &lt; 15/7 ≈ {fmt(F11_CROSS, 3)}; at x = 1 it is at 0.6 while f(1) = 0.5</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

function F12() {
  const win: [number, number] = [-1, 8]
  const levels = [0, 0.5, 1, 1.5, 2]
  const diag = 1.5 / Math.SQRT2
  return (
    <Fig
      id="f1-2"
      number="1.2"
      title="Coordinate-wise descent stalls on a crease: no coordinate direction is downhill, yet the function is unbounded below."
      note="The V-shaped curves are level sets of f; their vertices lie on the dashed crease x1 = x2. Minimizing over x1 from (2, 5) jumps to (5, 5), and minimizing over x2 there changes nothing, because each coordinate direction climbs out of the crease. Sliding down the crease, f(t, t) = 0.2t decreases without bound."
    >
      <Plane
        x={win}
        y={win}
        tickStep={1}
        axisLabels={['x1', 'x2']}
        maxHeight={560}
        label="Level curves of f(x) = |x1 − x2| + 0.1(x1 + x2): V shapes with vertices on the dashed diagonal crease x1 = x2, opening towards the lower left. A coordinate descent path from (2, 5) to (5, 5) where it is stuck at f = 1; four short arrows along plus and minus e1 and e2 show slopes 1.1, 0.9, 1.1, 0.9 and a longer arrow along minus (1, 1) shows the slope −0.2."
      >
        <Guide a={[-1, -1]} b={[8, 8]} dashed />
        <CLine p={[0, 0]} d={[1, 1]} series="lib-c4" width={1.75} dash="6 5" />
        {levels.map((c) => {
          const emph = c === 1
          const branches = f12Level(c, win, win)
          return (
            <g key={c}>
              {branches.map((b, i) => (
                <Segments key={i} segs={[b]} series="lib-c1" width={emph ? 2.5 : 1.1} />
              ))}
              {branches[0] ? (
                <PlaneText at={branches[0][0]} anchor="end" offset={[-4, 14]} className="fill-ink-muted text-[11px]">{`c = ${fmtTrim(c, 1)}`}</PlaneText>
              ) : null}
            </g>
          )
        })}
        <PolyLine pts={[[2, 5], [5, 5]]} series="lib-c3" width={2.5} />
        <SDot at={[2, 5]} series="lib-c3" r={5} />
        <PlaneText at={[2, 5]} anchor="middle" offset={[0, -12]} className="fill-ink text-[12px]">x^(0)</PlaneText>
        <SDot at={[5, 5]} series="lib-c3" r={5.5} />
        <PlaneText at={[5, 5]} anchor="start" offset={[10, -26]} className="fill-ink text-[12px]">stuck: f = 1</PlaneText>
        <Arrow from={[5, 5]} to={[5.8, 5]} series="lib-c2" width={2.5} label="+1.1" labelOffset={[6, 16]} />
        <Arrow from={[5, 5]} to={[4.2, 5]} series="lib-c2" width={2.5} label="+0.9" labelOffset={[-18, 18]} />
        <Arrow from={[5, 5]} to={[5, 5.8]} series="lib-c2" width={2.5} label="+1.1" labelOffset={[-40, -4]} />
        <Arrow from={[5, 5]} to={[5, 4.2]} series="lib-c2" width={2.5} label="+0.9" labelOffset={[8, 10]} />
        <Arrow from={[5, 5]} to={[5 - diag, 5 - diag]} series="lib-c3" width={3.5} label="−0.2" labelOffset={[-40, 16]} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">level curves f = c for c = 0, 0.5, 1, 1.5, 2 (c = 1 thick; the level c = −0.5 lies below the plotted window because f ≥ −0.2 there)</LegendItem>
        <LegendItem series="lib-c4">dashed: the crease x1 = x2, where every V has its vertex</LegendItem>
        <LegendItem series="lib-c2">one-sided slopes at (5, 5) along e1, −e1, e2, −e2: +{F12_SLOPES.e1}, +{F12_SLOPES.me1}, +{F12_SLOPES.e2}, +{F12_SLOPES.me2} (every coordinate direction climbs)</LegendItem>
        <LegendItem series="lib-c3">bold diagonal arrow along −(1, 1)/√2, length 1.5: slope −0.2 per unit of (−1, −1), so f(t, t) = 0.2t keeps falling</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f1-3 ───────────────────────── */

function F13Fig() {
  const step = f13Step()
  const diamond = (c: number): Vec2[] => [[c, 0], [0, c / 2], [-c, 0], [0, -c / 2]]
  return (
    <Fig
      id="f1-3"
      number="1.3"
      title="A negative subgradient step can increase the function value while still moving closer to the minimizer."
      note="The solid diamond is the level set f = 1 through x = (1, 0) and the dashed diamond is the level set f = 1.3. Stepping from x along −g with g = (1, 2) lands on the f = 1.3 level, so f went up, yet the new point lies inside the dotted unit circle around the minimizer: it is closer to x⋆. For this g, the distance decreases for every step 0 < α < 0.4."
    >
      <Plane
        x={[-1.5, 1.6]}
        y={[-1.1, 1.1]}
        tickStep={0.5}
        axisLabels={['x1', 'x2']}
        label="Level sets of f(x) = |x1| + 2|x2|: the solid diamond f = 1 with vertices (±1, 0), (0, ±0.5) and the dashed diamond f = 1.3. From x = (1, 0) the subgradient g = (1, 2), drawn at 0.3 of its length, and the step to (0.9, −0.2) where f = 1.3 and the distance to the minimizer is 0.922, inside the dotted unit circle."
      >
        <Poly pts={diamond(1)} series="lib-c1" opacity={0} width={2} />
        <Poly pts={diamond(1.3)} series="lib-c1" opacity={0} width={1.75} dashed />
        <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, 2 * Math.PI]} series="lib-c4" width={1.75} samples={120} dashed />
        <Arrow from={F13.x} to={[F13.x[0] + 0.3 * F13.g[0], F13.x[1] + 0.3 * F13.g[1]]} series="lib-c2" width={2.5} label="g" labelOffset={[8, -4]} />
        <Arrow from={F13.x} to={step} series="lib-c3" width={2.75} label="x − 0.1g" labelOffset={[-70, 22]} />
        <SDot at={F13.x} series="lib-c1" r={5} />
        <PlaneText at={F13.x} anchor="start" offset={[8, 18]} className="fill-ink text-[12px]">x, f = 1</PlaneText>
        <SDot at={step} series="lib-c3" r={5.5} />
        <PlaneText at={step} anchor="start" offset={[8, 18]} className="fill-ink text-[12px]">f = 1.3</PlaneText>
        <StarMark at={[0, 0]} series="lib-c4" r={8} />
        <PlaneText at={[0, 0]} anchor="start" offset={[10, 20]} className="fill-ink text-[12px]">x⋆</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">solid diamond: level set f = 1; dashed diamond: level set f = 1.3</LegendItem>
        <LegendItem series="lib-c4">dotted circle of radius 1 around x⋆ = (0, 0): the distance from x = (1, 0) to x⋆</LegendItem>
        <LegendItem series="lib-c2">g = (1, 2) ∈ ∂f(1, 0), drawn ×0.3</LegendItem>
        <LegendItem series="lib-c3">x − 0.1 g = ({step[0]}, {fmtTrim(step[1], 1)}), f = {fmtTrim(f13(step[0], step[1]), 1)}, distance {dec(Math.hypot(step[0], step[1]), 3)}</LegendItem>
      </LegendList>
      <Lines>
        <p>f increases by 0.3; distance to x⋆ decreases from 1 to {dec(Math.hypot(step[0], step[1]), 3)}.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

function F14() {
  const runs = useMemo(() => pwlAllRuns(3000), [])
  const curve = (gap: Float64Array): Pt[] => Array.from(gap, (g, i) => [i + 1, Math.log10(g)] as Pt)
  const yExp: [number, number] = [Math.log10(5e-3), Math.log10(3)]
  const xT = ticks(0, 3000, 500, 0)
  const panels: { key: 'a' | 'b' | 'c'; title: string; label: string }[] = [
    { key: 'a', title: '(a) constant step length', label: 'Panel (a): best gap against iteration for constant step lengths γ = 0.05, 0.01 and 0.005, with dashed horizontal lines at the guarantees Gγ/2 = 0.140, 0.028 and 0.014.' },
    { key: 'b', title: '(b) diminishing step sizes', label: 'Panel (b): best gap against iteration for step sizes 0.1/√k, 1/√k, 1/k and 10/k.' },
    { key: 'c', title: '(c) Polyak-type and memory-based steps', label: 'Panel (c): best gap against iteration for Polyak with known optimal value, estimated Polyak, filtered subgradient and CFM steps.' },
  ]
  return (
    <Fig
      id="f1-4"
      number="1.5"
      title="Subgradient method on a 20-variable, 100-term piecewise-linear problem: best gap versus iteration for different step-size rules."
      note="Each curve is the best objective gap found so far on an author-built 20 × 100 piecewise-linear instance, starting from x = 0 with initial gap 1.475. Panel (a) compares constant step lengths, panel (b) diminishing and square-summable step sizes, panel (c) Polyak-type and memory-based steps. After 3000 iterations every method sits between about 0.01 and 0.1, far below the worst-case guarantees but showing how slow subgradient methods are."
    >
      <PanelGrid cols={3}>
        {panels.map((p) => (
          <Panel key={p.key} title={p.title}>
            <LogPlot x={[0, 3000]} yExp={yExp} xTicks={xT} xLabel="iteration k" yLabel="f_best − f⋆" aspect={0.95} maxHeight={320} label={`${p.label} The vertical axis is logarithmic from 0.005 to 3.`}>
              {p.key === 'a'
                ? [0.05, 0.01, 0.005].map((g, i) => <HLine key={g} y={Math.log10(pwlAsymptote(g))} series={SERIES[i]} dashed width={1} />)
                : null}
              {runs[p.key].map((r, i) => (
                <Curve key={r.label} pts={curve(r.gap)} series={SERIES[i]} width={1.75} />
              ))}
            </LogPlot>
            <LegendList>
              {runs[p.key].map((r, i) => (
                <LegendItem key={r.label} series={SERIES[i]}>
                  {r.label}
                  {p.key === 'a' ? `  (guarantee Gγ/2 ≈ ${sig(pwlAsymptote([0.05, 0.01, 0.005][i]), 3)})` : ''}
                </LegendItem>
              ))}
            </LegendList>
          </Panel>
        ))}
      </PanelGrid>
      <Lines>
        <p>Vertical axes show f_best − f⋆ on a log scale (f⋆ = 1.42774, G = {fmt(PWL_G, 3)}); the three panels use the same range 0.005 … 3.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

const RULES: { value: I11Rule; label: string }[] = [
  { value: 'size', label: 'constant step size' },
  { value: 'length', label: 'constant step length' },
  { value: 'sqrt', label: 'a/√k' },
  { value: 'inv', label: 'a/k' },
  { value: 'polyak', label: 'Polyak' },
]
const D = I11_DEFAULTS
const pt4 = (p: Vec2) => `(${dec(p[0], 4)}, ${dec(p[1], 4)})`

function I11() {
  const [rule, setRule] = useState<I11Rule>(D.rule)
  const [alpha, setAlpha] = useState(D.alpha)
  const [gamma, setGamma] = useState(D.gamma)
  const [aSqrt, setASqrt] = useState(D.aSqrt)
  const [aInv, setAInv] = useState(D.aInv)
  const [K, setK] = useState(D.K)
  const [start, setStart] = useState<Vec2>(D.start)
  const reset = () => {
    setRule(D.rule)
    setAlpha(D.alpha)
    setGamma(D.gamma)
    setASqrt(D.aSqrt)
    setAInv(D.aInv)
    setK(D.K)
    setStart(D.start)
  }
  const param = rule === 'size' ? alpha : rule === 'length' ? gamma : rule === 'sqrt' ? aSqrt : aInv
  const run = useMemo(() => i11Run(rule, param, K, start), [rule, param, K, start])
  const contours = useMemo(
    () => I11_LEVELS.map((lv) => ({ lv, segs: contourSegments((x, y) => i11F([x, y]), I11_WINDOW.x, I11_WINDOW.y, 140, 120, lv) })),
    [],
  )
  const creases = useMemo(() => i11Creases(), [])
  const xK = run.xs[K - 1]
  const fK = run.f[K - 1]
  const fb = run.fBest[K - 1]
  const gapRaw = fb - I11_FSTAR
  const gapZero = gapRaw < 1e-12
  const bound = run.bound[K - 1]
  const activeK = i11Active(xK)
  const activeStart = i11Active(start)
  const FLOOR = 1e-4
  const gapPts: Pt[] = run.fBest.map((v, i) => [i + 1, logClamp(v - I11_FSTAR, FLOOR).y])
  const firstFloor = run.fBest.findIndex((v) => v - I11_FSTAR <= FLOOR)
  const boundPts: Pt[] = run.bound.map((b, i) => [i + 1, Number.isFinite(b) && b <= 10 && b > 0 ? Math.log10(b) : NaN])
  const xT = niceTicks(0, K, 5).map((v) => ({ v, label: String(v) }))
  const best = run.xs[run.bestIndex]
  const paramField =
    rule === 'polyak' ? null : (
      <StrictSliderField
        name={rule === 'size' ? 'Step size α' : rule === 'length' ? 'Step length γ' : 'Coefficient a'}
        label={rule === 'size' ? 'Step size α' : rule === 'length' ? 'Step length γ' : rule === 'sqrt' ? 'Coefficient a in a/√k' : 'Coefficient a in a/k'}
        value={param}
        min={rule === 'sqrt' ? 0.05 : rule === 'inv' ? 0.1 : 0.01}
        max={rule === 'sqrt' ? 2 : rule === 'inv' ? 5 : 0.5}
        step={rule === 'sqrt' ? 0.05 : rule === 'inv' ? 0.1 : 0.01}
        onChange={rule === 'size' ? setAlpha : rule === 'length' ? setGamma : rule === 'sqrt' ? setASqrt : setAInv}
        format={(v) => fmtTrim(v, 2)}
      />
    )
  return (
    <Fig
      id="i1-1"
      number="1.4"
      kind="Interactive"
      title="The subgradient method on a three-piece function: compare step-size rules, watch the zig-zag and the best value."
      note="Left: contour lines of the three-piece function, its creases (dashed) and the path of the subgradient method from the draggable start. Right: the best gap so far on a log scale with the worst-case bound of Theorem 1.4 (dashed). With fixed step sizes or lengths the path ends up zig-zagging across the creases near x⋆, so the last iterate is noticeably worse than the best one; diminishing rules shrink the zig-zag."
    >
      <PanelGrid cols={2}>
        <Panel title="Contours, creases and the iterate path">
          <Plane
            x={I11_WINDOW.x}
            y={I11_WINDOW.y}
            tickStep={1}
            axisLabels={['x1', 'x2']}
            maxHeight={520}
            label={`Contour lines of f(x) = max{x1 + 2 x2 − 1, −2 x1 + x2 + 2.5, x1 − 3 x2 + 1.5} with its three creases and the iterate path of ${K} steps from the start (${fmtTrim(start[0], 2)}, ${fmtTrim(start[1], 2)}); the last iterate is ${pt4(xK)} and the best value found is ${dec(fb, 4)}. The minimizer is (1, 0.5) with f = 1.`}
          >
            {contours.map((c) => (
              <Segments key={c.lv} segs={c.segs} series="lib-c1" width={1} opacity={0.75} />
            ))}
            {creases.map((c, i) => {
              const seg = rayInBox(c.from, c.dir, I11_WINDOW.x, I11_WINDOW.y)
              return seg ? <Segments key={i} segs={[seg]} series="lib-c1" width={1.5} dashed /> : null
            })}
            <PolyLine pts={run.xs} series="lib-c3" width={1.5} />
            {run.xs.map((p, i) => (
              <SDot key={i} at={p} series="lib-c3" r={i === 0 || i === K - 1 ? 3.5 : 2.2} />
            ))}
            <Ring at={best} series="lib-c4" r={7} width={2.25} />
            <StarMark at={I11_XSTAR} series="lib-c4" r={9} />
            <PlaneText at={I11_XSTAR} anchor="start" offset={[12, 20]} className="fill-ink text-[12px]">x⋆ = (1, 0.5)</PlaneText>
            <DragPoint at={start} onChange={setStart} label="Start point x1 of the iteration" series="lib-c3" snap={0.05} step={0.05} shiftFactor={10} />
          </Plane>
        </Panel>
        <Panel title="Best gap f_best − f⋆ (log scale) and the Theorem 1.4 bound">
          <LogPlot
            x={[0, K]}
            yExp={[-4, 1]}
            xTicks={xT}
            xLabel="iteration k"
            yLabel="gap"
            aspect={0.95}
            maxHeight={420}
            label={`Best gap f_best minus f star against iteration k on a log scale from 10 to the power −4 up to 10. After ${K} iterations the gap is ${gapZero ? '0, shown at the axis floor' : sig(gapRaw, 4)}.`}
          >
            <Curve pts={boundPts} series="lib-c2" width={1.75} dashed />
            <Curve pts={gapPts} series="lib-c3" width={2.25} />
            {firstFloor >= 0 ? <Ring at={[firstFloor + 1, Math.log10(FLOOR)]} series="lib-c3" r={5.5} /> : null}
          </LogPlot>
          <LegendList>
            <LegendItem series="lib-c3">gap f_best^(k) − f⋆</LegendItem>
            <LegendItem series="lib-c2">bound of Theorem 1.4 (dashed; omitted where it exceeds 10)</LegendItem>
            <LegendItem series="lib-c4">ring in the contour panel: the best iterate; star: the minimizer x⋆</LegendItem>
          </LegendList>
        </Panel>
      </PanelGrid>
      <div className="mt-6 space-y-6">
        <SegToggle label="Step-size rule" value={rule} onChange={(v) => setRule(v as I11Rule)} options={RULES} />
        <ControlGrid max={2}>
          {paramField}
          <StrictSliderField name="Iterations K" label="Iterations K" value={K} min={1} max={500} step={1} onChange={setK} format={(v) => String(v)} />
          <PointFields name="Start x^(1)" value={start} onChange={setStart} x={I11_WINDOW.x} y={I11_WINDOW.y} labels={['x1', 'x2']} />
        </ControlGrid>
        <ButtonRow label="Reset">
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>x^({K}) = {pt4(xK)}</p>
        <p>f(x^({K})) = {dec(fK, 4)}</p>
        <p>f_best^({K}) = {dec(fb, 4)}</p>
        <p>
          gap f_best − f⋆ = {gapZero ? '0 (optimum reached; shown at the axis floor)' : sig(gapRaw, 4)}
        </p>
        <p>
          R = {dec(run.R, 3)}, G = {dec(I11_G, 3)}
        </p>
        <p>
          Theorem 1.4 bound = {Number.isFinite(bound) ? sig(bound, 4) : '—'}
          {Number.isFinite(bound) && bound > 10 ? ' (bound off scale)' : ''}
        </p>
        <p>active piece at x^({K}): {activeK.j + 1}</p>
        {activeStart.tie ? <p>tie at the start: using piece {activeStart.j + 1}</p> : null}
        {activeK.tie ? <p>tie: using piece {activeK.j + 1}</p> : null}
        {rule === 'polyak' && run.stoppedAt !== null ? <p>optimal point reached, iteration stops (from k = {run.stoppedAt}, step 0)</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

function circlePts(r: number, n = 120): Vec2[] {
  return Array.from({ length: n }, (_, i) => [r * Math.cos((2 * Math.PI * i) / n), r * Math.sin((2 * Math.PI * i) / n)] as Vec2)
}

function I12() {
  const [r, setR] = useState(I12_DEFAULTS.r)
  const [start, setStart] = useState<Vec2>(I12_DEFAULTS.start)
  const [shown, setShown] = useState(0)
  const [running, setRunning] = useState(false)
  const path = useMemo(() => i12Path(r, start), [r, start])
  const rel = i12Relation(r)
  const chord = useMemo(() => i12Chord(r), [r])
  const cur = path[Math.min(shown, path.length - 1)]
  const atEnd = cur.next === null
  const changeR = (v: number) => {
    setR(v)
    setShown(0)
    setRunning(false)
  }
  const changeStart = (p: Vec2) => {
    setStart(p)
    setShown(0)
    setRunning(false)
  }
  const reset = () => {
    setR(I12_DEFAULTS.r)
    setStart(I12_DEFAULTS.start)
    setShown(0)
    setRunning(false)
  }
  useEffect(() => {
    if (!running) return
    if (atEnd) {
      setRunning(false)
      return
    }
    const t = window.setTimeout(() => setShown((s) => s + 1), 70)
    return () => window.clearTimeout(t)
  }, [running, shown, atEnd])
  const visible = path.slice(0, shown + 1).map((s) => s.x)
  const ratio = i12Ratio(path, shown)
  const closePair: [Vec2, Vec2] | null = rel === 'disjoint' ? [[(r * 1) / Math.sqrt(5), (r * 2) / Math.sqrt(5)], [0.8, 1.6]] : null
  const stopMet = atEnd && cur.max < 1e-6
  const status: string[] = []
  if (rel === 'intersect') status.push('sets intersect: iterates converge to a point of the chord')
  else if (rel === 'touch') status.push('sets touch at the single point (0.8, 1.6): convergence becomes very slow (sublinear)')
  else status.push(`sets are disjoint: the distance cannot reach 0; it settles at ${dec(I12_LINE_DIST - r, 4)}`)
  if (shown === 0 && cur.max < 1e-6) status.push('start is feasible')
  else if (stopMet) status.push('stopping test met: max distance < 10⁻⁶')
  else if (atEnd) status.push(`stopped after ${I12_MAX_PROJECTIONS} projections (cap)${rel === 'disjoint' ? '; the iterates alternate between the two closest points' : ''}`)
  return (
    <Fig
      id="i1-2"
      number="1.6"
      kind="Interactive"
      title="Alternating projections between a disc and a line: the subgradient method with Polyak's step on the farthest-set distance."
      note="The shaded disc and the line are the two convex sets; the thick segment is their intersection. Each step projects the current point onto whichever set is farther away, which is exactly a subgradient step with Polyak's step size on f(x) = max{dist(x, C1), dist(x, C2)}. Shrinking the radius below 1.789 separates the sets and the distance stops decreasing."
    >
      <Plane
        x={I12_WINDOW.x}
        y={I12_WINDOW.y}
        tickStep={1}
        axisLabels={['x1', 'x2']}
        maxHeight={560}
        label={`The disc of radius ${fmtTrim(r, 2)} centred at the origin, the line x1 + 2 x2 = 4, and the alternating-projection iterates from the start (${fmtTrim(start[0], 2)}, ${fmtTrim(start[1], 2)}). After ${shown} projections the iterate is ${pt4(cur.x)}, at distance ${dec(cur.d1, 4)} from the disc and ${dec(cur.d2, 4)} from the line. ${rel === 'intersect' ? 'The sets intersect along a chord.' : rel === 'touch' ? 'The sets touch at one point.' : 'The sets are disjoint.'}`}
      >
        <Poly pts={circlePts(r)} series="lib-c1" opacity={0.12} width={2} />
        <CLine p={[4, 0]} d={[-2, 1]} series="lib-c2" width={2.25} label="x1 + 2 x2 = 4" labelAt={0.12} labelOffset={[6, -8]} />
        {chord ? <PolyLine pts={chord} series="lib-c4" width={5} /> : null}
        {closePair ? closePair.map((p, i) => <SquareMark key={i} at={p} series="lib-c4" s={5} />) : null}
        {rel === 'touch' ? <SquareMark at={[0.8, 1.6]} series="lib-c4" s={5} /> : null}
        <PolyLine pts={visible} series="lib-c3" width={1.25} />
        {visible.map((p, i) => (
          <SDot key={i} at={p} series="lib-c3" r={i === visible.length - 1 ? 4.5 : 2.6} />
        ))}
        <DragPoint at={start} onChange={changeStart} label="Start point" series="lib-c3" snap={0.05} step={0.05} shiftFactor={10} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">disc C1 (radius r, centre the origin)</LegendItem>
        <LegendItem series="lib-c2">line C2: x1 + 2 x2 = 4, at distance {dec(I12_LINE_DIST, 3)} from the origin</LegendItem>
        <LegendItem series="lib-c4">thick segment: the intersection (chord); small squares: the closest points when the sets are disjoint, or the touching point</LegendItem>
        <LegendItem series="lib-c3">iterates, joined by thin segments, alternating between the sets; the draggable handle is the start</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <StrictSliderField name="Radius r" label="Radius r" value={r} min={1} max={3} step={0.01} onChange={changeR} format={(v) => fmtTrim(v, 2)} />
          <PointFields name="Start" value={start} onChange={changeStart} x={I12_WINDOW.x} y={I12_WINDOW.y} labels={['x1', 'x2']} />
        </ControlGrid>
        <ButtonRow label="Projection controls">
          <ActionButton onClick={() => setShown((s) => (path[Math.min(s, path.length - 1)].next ? s + 1 : s))} disabled={atEnd}>
            Step
          </ActionButton>
          <ActionButton onClick={() => setRunning((v) => !v)} pressed={running} disabled={atEnd && !running}>
            {running ? 'Pause' : 'Run'}
          </ActionButton>
          <ActionButton onClick={() => changeR(I12_LINE_DIST)}>Touching radius r = 4/√5</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>k = {shown + 1}</p>
        <p>x^(k) = {pt4(cur.x)}</p>
        <p>distance to disc = {dec(cur.d1, 4)}; distance to line = {dec(cur.d2, 4)}</p>
        <p>max distance = {cur.max === 0 ? '0' : sig(cur.max, 4)}</p>
        <p>ratio of successive max distances = {ratio === null ? '—' : dec(ratio, 3)}</p>
        {status.map((s) => (
          <p key={s} className="font-semibold">
            {s}
          </p>
        ))}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11 />
    case 'f1-2':
      return <F12 />
    case 'f1-3':
      return <F13Fig />
    case 'f1-4':
      return <F14 />
    case 'i1-1':
      return <I11 />
    case 'i1-2':
      return <I12 />
    default:
      return null
  }
}
