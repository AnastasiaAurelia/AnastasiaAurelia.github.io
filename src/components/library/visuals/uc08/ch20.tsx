import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Arrow, DragPoint, Dot, LegendItem, Plane, PlaneText, Poly, SeriesLine, fmtTrim, type Series } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { Fig, LegendList, Lines, NumField, SDot, SegToggle, Segments, SquareMark, ticks } from './shared'
import { Bars } from './plots-late'
import { niceTickList, stepPath } from './math-late'
import { circlePoly, dec, logTicks, type Pt } from './math-shared'
import {
  CONVEX_OPTIMUM,
  DATASETS,
  LAMBDA_MAX_SLIDES,
  NEURON_PATH,
  PATH_LAMBDA_MAX,
  PATH_VALUE_MAX,
  P_CURVE,
  P_TANGENT_AT,
  P_TANGENT_SLOPE,
  TRAIN_RUNS,
  W_LIM,
  ZERO_NETWORK_VALUE,
  angleDeg,
  groupShrink,
  lassoObjective,
  neuronState,
  pCurveSamples,
  reached,
  regionPolygon,
  ridgeObjective,
  scalarShrink,
  scalarTop,
  tangentAt,
  type DatasetKey,
} from './math-ch20'

const TXT = 'fill-ink text-[12px]'
const TXT_MUTED = 'fill-ink-muted text-[11px]'
const REGION_SERIES: Series[] = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4']
const f4 = (v: number) => dec(v, 4)
const fmt1 = (v: number) => fmtTrim(v, 1)
const pat = (p: number[]) => `(${p.join(',')})`

/* ───────────────────────── i20-1 ───────────────────────── */

const SHRINK_DEFAULT = { y: 3, lambda: 1, q1: 3, q2: 4, lambdaG: 2 }

function I201() {
  const [mode, setMode] = useState('scalar')
  const [y, setY] = useState(SHRINK_DEFAULT.y)
  const [lambda, setLambda] = useState(SHRINK_DEFAULT.lambda)
  const [q1, setQ1] = useState(SHRINK_DEFAULT.q1)
  const [q2, setQ2] = useState(SHRINK_DEFAULT.q2)
  const [lambdaG, setLambdaG] = useState(SHRINK_DEFAULT.lambdaG)
  const reset = () => {
    setMode('scalar')
    setY(SHRINK_DEFAULT.y)
    setLambda(SHRINK_DEFAULT.lambda)
    setQ1(SHRINK_DEFAULT.q1)
    setQ2(SHRINK_DEFAULT.q2)
    setLambdaG(SHRINK_DEFAULT.lambdaG)
  }
  const sc = useMemo(() => scalarShrink(y, lambda), [y, lambda])
  const top = scalarTop(y, lambda)
  const ridgeCurve = useMemo(() => sampleFn((x) => ridgeObjective(x, y, lambda), -6, 6, 240), [y, lambda])
  const lassoCurve = useMemo(() => sampleFn((x) => lassoObjective(x, y, lambda), -6, 6, 240), [y, lambda])
  const gr = useMemo(() => groupShrink([q1, q2], lambdaG), [q1, q2, lambdaG])
  const ring = useMemo(() => circlePoly([0, 0], lambdaG, 160), [lambdaG])
  return (
    <Fig
      id="i20-1"
      number="20.1"
      kind="Interactive"
      title="Shrinking a number with a squared penalty versus an absolute-value penalty."
      note="The curves are the total cost of choosing x: distance to the data value plus the penalty. The ridge minimiser slides toward zero but never arrives; the lasso minimiser reaches zero as soon as lambda is at least |y|. The same switching-off of whole blocks is what lets the convex network choose how many neurons it uses."
    >
      <SegToggle label="Mode" value={mode} onChange={setMode} options={[{ value: 'scalar', label: 'scalar' }, { value: 'group', label: 'group' }]} />
      {mode === 'scalar' ? (
        <>
          <div className="mt-4">
            <Plane x={[-6, 6]} y={[0, top]} equal={false} bare aspect={0.6} maxHeight={400} label={`Total cost of choosing x on [−6, 6] for the data value y = ${fmt1(y)} and penalty weight λ = ${fmt1(lambda)}. Ridge ½(x − y)² + ½λx²: minimum ${f4(sc.fRidge)} at x = ${f4(sc.xRidge)}. Lasso ½(x − y)² + λ|x|: minimum ${f4(sc.fLasso)} at x = ${f4(sc.xLasso)}.`}>
              <TickGrid xTicks={ticks(-6, 6, 2, 0)} yTicks={niceTickList(0, top, 4)} xLabel="x" />
              <Curve pts={ridgeCurve} series="lib-c1" width={2.25} />
              <Curve pts={lassoCurve} series="lib-c2" width={2.25} />
              <Segments segs={[[[sc.xRidge, 0], [sc.xRidge, sc.fRidge]]]} series="lib-c1" dashed width={1.25} />
              <Segments segs={[[[sc.xLasso, 0], [sc.xLasso, sc.fLasso]]]} series="lib-c2" dashed width={1.25} />
              <Segments segs={[[[y, 0], [y, top * 0.05]]]} muted width={2.5} />
              <PlaneText at={[y, top * 0.05]} anchor="middle" offset={[0, -5]} className={TXT_MUTED}>y</PlaneText>
              <SDot at={[sc.xRidge, sc.fRidge]} series="lib-c1" r={5.5} />
              <SDot at={[sc.xLasso, sc.fLasso]} series="lib-c2" r={5.5} />
            </Plane>
          </div>
          <LegendList>
            <LegendItem series="lib-c1">ridge: ½(x − y)² + ½λx²</LegendItem>
            <LegendItem series="lib-c2">lasso: ½(x − y)² + λ|x|</LegendItem>
            <li>dots with dashed drop lines: the minimisers; grey tick: the data value y</li>
          </LegendList>
          <div className="mt-6 space-y-6">
            <ControlGrid max={2}>
              <NumField label="Data value y" value={y} min={-5} max={5} step={0.1} onChange={setY} format={fmt1} />
              <NumField label="Penalty weight λ" value={lambda} min={0} max={5} step={0.1} onChange={setLambda} format={fmt1} />
            </ControlGrid>
            <div className="flex flex-wrap gap-2"><ResetButton onClick={reset} /></div>
          </div>
          <div className="mt-6">
            <StatGrid cols={4}>
              <Stat label="x_ridge = y/(1+λ)" value={f4(sc.xRidge)} sub={sc.noPenalty ? 'no penalty' : undefined} />
              <Stat label="x_lasso = soft(y, λ)" value={f4(sc.xLasso)} sub={sc.noPenalty ? 'no penalty' : sc.thresholded ? 'lasso: exactly 0 (thresholded)' : undefined} />
              <Stat label="F_ridge(x_ridge)" value={f4(sc.fRidge)} />
              <Stat label="F_lasso(x_lasso)" value={f4(sc.fLasso)} />
            </StatGrid>
          </div>
        </>
      ) : (
        <>
          <div className="mt-4">
            <Plane x={[-6, 6]} y={[-6, 6]} tickStep={2} maxHeight={440} label={`The plane [−6, 6]². The point q = (${fmt1(q1)}, ${fmt1(q2)}) in grey, the shrunk point x* = (${f4(gr.x[0])}, ${f4(gr.x[1])}) in colour with a thin line from q, and the dashed circle of radius λ = ${fmt1(lambdaG)} about the origin. ${gr.off ? 'q is inside the circle, so the block is switched off: x* = (0, 0).' : 'x* lies on the same ray as q, shortened by λ.'}`} axisLabels={['q₁', 'q₂']}>
              <Poly pts={ring} series="lib-ink" opacity={0} width={1.5} dashed />
              <Segments segs={[[[q1, q2], [gr.x[0], gr.x[1]]]]} muted width={1.25} />
              <Dot at={[q1, q2]} className="fill-ink-muted" r={5.5} />
              <PlaneText at={[q1, q2]} anchor="start" offset={[8, -8]} className={TXT}>q</PlaneText>
              <SDot at={gr.x} series="lib-c2" r={6} />
              <PlaneText at={gr.x} anchor="start" offset={[9, 15]} className={TXT}>x*</PlaneText>
            </Plane>
          </div>
          <LegendList>
            <LegendItem series="lib-c2">x* = max(1 − λ/‖q‖, 0) q, the minimiser of ½‖x − q‖² + λ‖x‖</LegendItem>
            <li>grey dot: the data point q; dashed circle: radius λ about the origin</li>
          </LegendList>
          <div className="mt-6 space-y-6">
            <ControlGrid max={3}>
              <NumField label="q1" value={q1} min={-6} max={6} step={0.1} onChange={setQ1} format={fmt1} />
              <NumField label="q2" value={q2} min={-6} max={6} step={0.1} onChange={setQ2} format={fmt1} />
              <NumField label="Penalty weight λ" value={lambdaG} min={0} max={10} step={0.1} onChange={setLambdaG} format={fmt1} />
            </ControlGrid>
            <div className="flex flex-wrap gap-2"><ResetButton onClick={reset} /></div>
          </div>
          <div className="mt-6">
            <StatGrid cols={4}>
              <Stat label="‖q‖" value={f4(gr.norm)} />
              <Stat label="x*" value={`(${f4(gr.x[0])}, ${f4(gr.x[1])})`} sub={gr.off ? 'block switched off: x* = (0, 0)' : undefined} />
              <Stat label="‖x*‖" value={f4(gr.xNorm)} />
              <Stat label="objective ½‖x* − q‖² + λ‖x*‖" value={f4(gr.objective)} />
            </StatGrid>
          </div>
          <Lines>{lambdaG === 0 ? <p>no penalty</p> : null}</Lines>
        </>
      )}
    </Fig>
  )
}

/* ───────────────────────── f20-1 ───────────────────────── */

const F201_REGIONS: { n: number; at: Pt; pattern: string; on: string; D: string }[] = [
  { n: 1, at: [0.56, -0.26], pattern: '(1,1,1)', on: 'neurons on: 1,2,3', D: 'D₁ = I' },
  { n: 2, at: [-0.29, 0.69], pattern: '(1,1,0)', on: 'neurons on: 1,2', D: 'D₂ = diag(1,1,0)' },
  { n: 3, at: [-0.51, -0.21], pattern: '(0,0,0)', on: 'neurons on: none', D: 'D₃ = 0' },
  { n: 4, at: [0.29, -0.69], pattern: '(0,0,1)', on: 'neurons on: 3', D: 'D₄ = diag(0,0,1)' },
]

function F201() {
  const A = DATASETS.A
  const unit = useMemo(() => circlePoly([0, 0], 1, 160), [])
  return (
    <Fig
      id="f20-1"
      number="20.2"
      title="Two lines through the origin cut the weight plane into four activation patterns."
      note="Each point of the plane is a possible weight vector w of one hidden neuron. The lines are where a data point's pre-activation changes sign, so crossing a line switches that neuron on or off for that data point; inside a region the ReLU is linear. Data points 1 and 2 are parallel, so they share a line."
    >
      <Plane x={[-W_LIM, W_LIM]} y={[-W_LIM, W_LIM]} tickStep={0.5} maxHeight={460} axisLabels={['w₁', 'w₂']} label="The weight plane (w₁, w₂) from −1.5 to 1.5 with the unit circle. Two lines through the origin: w₁ + w₂ = 0 (the hyperplane of data points 1 and 2, which are parallel) and w₁ = 0 (data point 3). They cut the plane into four regions: R1 (angles −45° to 90°) pattern (1,1,1), D = I, neurons on 1, 2, 3; R2 (90° to 135°) pattern (1,1,0), neurons 1 and 2; R3 (135° to 270°) pattern (0,0,0), no neuron on; R4 (270° to 315°) pattern (0,0,1), neuron 3 only.">
        {[1, 2, 3, 4].map((n) => (
          <Poly key={n} pts={regionPolygon(A, n)} series={REGION_SERIES[n - 1]} opacity={0.2} width={0} />
        ))}
        <Poly pts={unit} series="lib-ink" opacity={0} width={1.25} />
        <SeriesLine p={[0, 0]} d={[1, -1]} series="lib-ink" width={2.25} />
        <SeriesLine p={[0, 0]} d={[0, 1]} series="lib-ink" width={2.25} />
        <Arrow to={[Math.SQRT1_2, Math.SQRT1_2]} series="lib-ink" width={2} label="x₁, x₂" labelOffset={[6, -6]} />
        <Arrow to={[1, 0]} series="lib-ink" width={2} label="x₃" labelOffset={[4, 16]} />
        {F201_REGIONS.map((r) => (
          <g key={r.n}>
            <PlaneText at={r.at} anchor="middle" offset={[0, -3]} className="fill-ink text-[13px] font-semibold">{`R${r.n}`}</PlaneText>
            <PlaneText at={r.at} anchor="middle" offset={[0, 12]} className={TXT_MUTED}>{r.pattern}</PlaneText>
          </g>
        ))}
      </Plane>
      <LegendList>
        {F201_REGIONS.map((r) => (
          <LegendItem key={r.n} series={REGION_SERIES[r.n - 1]}>{`R${r.n}: pattern ${r.pattern}, ${r.D}; ${r.on}`}</LegendItem>
        ))}
        <li>black lines: w₁ + w₂ = 0 (normal (1,1), data points 1 and 2, “x₁, x₂ (parallel)”) and w₁ = 0 (normal (1,0), data point 3, “x₃”); grey circle: ‖w‖ = 1</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i20-2 ───────────────────────── */

const TIE_BAR = 1e-9
const W0: Pt = [Math.SQRT1_2, Math.SQRT1_2]

function I202() {
  const [key, setKey] = useState<DatasetKey>('A')
  const [w, setW] = useState<Pt>(W0)
  const ds = DATASETS[key]
  const st = neuronState(ds, w)
  const unit = useMemo(() => circlePoly([0, 0], 1, 160), [])
  const polys = useMemo(() => ds.regions.map((_, i) => regionPolygon(ds, i + 1)), [ds])
  const reset = () => {
    setKey('A')
    setW(W0)
  }
  const setAngle = (deg: number) => {
    const t = (deg * Math.PI) / 180
    setW([Number(Math.cos(t).toFixed(4)), Number(Math.sin(t).toFixed(4))])
  }
  const regionText = st.zero ? 'none (w = 0)' : st.regions.length > 1 ? `boundary of ${st.regions.map((r) => `R${r}`).join(' and ')}` : `R${st.regions[0]}`
  const barPts = st.pre.map((v, j) => [j + 1, v] as Pt)
  const ymax = Math.max(1, ...st.pre.map(Math.abs)) * 1.2
  return (
    <Fig
      id="i20-2"
      number="20.3"
      kind="Interactive"
      title="Drag a neuron's weight vector and watch which data points switch on."
      note="The plane is the space of possible first-layer weights of one neuron. A data point switches on or off when w crosses its line. Within a region the neuron output equals D X w, a linear function of w, which is what makes the convex reformulation possible."
    >
      <SegToggle label="Dataset" value={key} onChange={(v) => setKey(v as DatasetKey)} options={[{ value: 'A', label: 'A slides' }, { value: 'B', label: 'B general position' }]} />
      <div className="@container mt-4">
        <div className="grid grid-cols-1 gap-6 @min-[36rem]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="min-w-0">
            <Plane x={[-W_LIM, W_LIM]} y={[-W_LIM, W_LIM]} tickStep={0.5} maxHeight={440} axisLabels={['w₁', 'w₂']} label={`The weight plane of dataset ${key}. Draggable weight vector w = (${f4(w[0])}, ${f4(w[1])}), pattern (${st.pattern.join(',')}), ${st.zero ? 'at the origin' : `region ${regionText}`}. Lines: ${ds.lines.map((l) => l.label).join(' and ')}.`}>
              {polys.map((p, i) => (
                <Poly key={i} pts={p} series={REGION_SERIES[i % 4]} opacity={st.regions.includes(i + 1) ? 0.34 : 0.1} width={0} />
              ))}
              <Poly pts={unit} series="lib-ink" opacity={0} width={1.25} />
              {ds.lines.map((l) => (
                <SeriesLine key={l.label} p={[0, 0]} d={[-l.normal[1], l.normal[0]]} series="lib-ink" width={2} />
              ))}
              {st.zero ? null : <Arrow to={w} series="lib-c1" width={2.25} />}
              <DragPoint at={w} onChange={setW} label="Weight vector w" series="lib-c1" snap={0.01} step={0.05} />
            </Plane>
          </div>
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">pre-activations (X w)ⱼ</p>
            <Plane x={[0.4, 3.6]} y={[-ymax, ymax]} equal={false} bare aspect={0.8} maxHeight={260} label={`Bar chart of the three pre-activations X w = (${st.pre.map(f4).join(', ')}); negative ones are greyed and give a zero output.`}>
              <TickGrid xTicks={[1, 2, 3].map((v) => ({ v, label: `x${v}` }))} yTicks={niceTickList(-ymax, ymax, 4)} />
              <HLine y={0} dashed={false} width={1} />
              <Bars pts={barPts.filter((p) => p[1] > TIE_BAR)} series="lib-c1" />
              <Bars pts={barPts.filter((p) => p[1] <= TIE_BAR)} series="lib-ink" opacity={0.3} />
            </Plane>
            <div className="mt-3 flex flex-wrap gap-4" aria-live="polite">
              {st.pattern.map((on, j) => (
                <span key={j} className="inline-flex items-center gap-2 text-sm text-ink">
                  <span aria-hidden="true" className="inline-block h-3 w-3 rounded-full border border-ink" style={{ background: on ? 'var(--lib-c2)' : 'var(--color-paper)' }} />
                  {`point ${j + 1} ${on ? 'on' : 'off'}`}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <NumField label="Angle of w on the unit circle (degrees)" value={st.zero ? 0 : angleDeg(w)} min={0} max={360} step={1} onChange={setAngle} format={(v) => String(Math.round(v))} />
        </ControlGrid>
        <div className="flex flex-wrap gap-2"><ResetButton onClick={reset} /></div>
      </div>
      <div className="mt-6">
        <StatGrid cols={3}>
          <Stat label="w₁, w₂" value={`(${f4(w[0])}, ${f4(w[1])})`} />
          <Stat label="X w" value={`(${st.pre.map(f4).join(', ')})`} />
          <Stat label="pattern" value={pat(st.pattern)} sub={`D = diag(${st.pattern.join(', ')})`} />
          <Stat label="region" value={regionText} />
          <Stat label="output (X w)₊ = D X w" value={`(${st.output.map(f4).join(', ')})`} />
          <Stat label="patterns for this dataset" value={`${ds.regions.length} (bound ${ds.bound})`} />
        </StatGrid>
      </div>
      <Lines>
        {st.zero ? <p>w = 0: every point is on the boundary; the neuron is identically zero</p> : null}
        {st.tie ? <p>on a boundary line: a tie, the neuron output is 0 for that point under either convention</p> : null}
      </Lines>
    </Fig>
  )
}


/* ───────────────────────── f20-2 ───────────────────────── */

function F202() {
  const curve = useMemo(() => pCurveSamples(), [])
  const interior = P_CURVE.slice(0, 6)
  const tangent: Pt[] = [[0, tangentAt(0)], [3, tangentAt(3)]]
  return (
    <Fig
      id="f20-2"
      number="20.4"
      title="The optimal training value of the convex network is concave in lambda and reaches the zero-network value at lambda_max."
      note="Each point is the minimum of 0.5 ‖Σ D_i X (u_i − v_i) − y‖² + λ × penalty. Because it is a minimum of functions that are affine in λ, the curve is concave, and its slope at λ is the penalty of the optimal network (the dashed tangent at λ = 1 has slope 0.7524). Beyond λ_max the best network is the zero network."
    >
      <Plane x={[0, 10]} y={[0, 3.2]} equal={false} bare aspect={0.62} maxHeight={420} label={`The optimal training value p(λ) of the convex program for λ from 0.1 to 10: ${P_CURVE.map((p) => `(${fmtTrim(p[0], 4)}, ${dec(p[1], 4)})`).join(', ')}, then constant 3. The curve is concave and increasing. A dashed tangent at λ = 1 has slope 0.7524. A dashed horizontal line marks 0.5‖y‖² = 3 and a dashed vertical line marks λ_max = ${dec(LAMBDA_MAX_SLIDES, 4)}.`}>
        <TickGrid xTicks={ticks(0, 10, 2, 0)} yTicks={ticks(0, 3, 0.5, 1)} xLabel="λ" yLabel="p(λ)" />
        <HLine y={ZERO_NETWORK_VALUE} />
        <VLine x={LAMBDA_MAX_SLIDES} />
        <Curve pts={tangent} series="lib-c2" width={2} dashed />
        <Curve pts={curve} series="lib-c1" width={3} />
        {interior.map((p) => (
          <SDot key={p[0]} at={p} series="lib-c1" r={4.5} />
        ))}
        <PlaneText at={[P_TANGENT_AT, 1.645239]} anchor="start" offset={[12, 28]} className={TXT}>one neuron active</PlaneText>
        <PlaneText at={[LAMBDA_MAX_SLIDES, 0.35]} anchor="end" offset={[-6, 0]} className={TXT}>{`λ_max = ${dec(LAMBDA_MAX_SLIDES, 4)}`}</PlaneText>
        <PlaneText at={[10, ZERO_NETWORK_VALUE]} anchor="end" offset={[-4, 17]} className={TXT}>zero network, p = 3</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">p(λ), primal = dual (zero gap); dots: the tabulated values at λ = 0.1, 0.5, 1, 2, 4, 8</LegendItem>
        <LegendItem series="lib-c2">{`tangent at λ = 1: slope ‖u*‖ = ${P_TANGENT_SLOPE}`}</LegendItem>
        <li>grey dashed lines: p = 0.5‖y‖² = 3 and λ_max = √74 = 8.6023; no value is claimed at λ = 0</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f20-4 ───────────────────────── */

const P_SCALE = 6
const PATH_X = (l: number) => Math.log10(l)

function F204() {
  const counts: Pt[] = NEURON_PATH.map((r) => [PATH_X(r.lambda), r.count])
  const pvals: Pt[] = NEURON_PATH.map((r) => [PATH_X(r.lambda), r.p * P_SCALE])
  return (
    <Fig
      id="f20-4"
      number="20.5"
      title="As the penalty grows the optimal network loses neurons until it disappears at lambda_max."
      evidence={['SYNTHESIS']}
      note="Each lambda gives one convex problem. A block of the solution that is not zero is a neuron of the optimal network. The grid is coarse, so only the neuron counts 11, 8, 5, 2 and 0 are shown."
    >
      <Plane x={[-3, 1]} y={[0, 12]} equal={false} bare aspect={0.62} maxHeight={420} label={`Neuron count and optimal value against λ on a logarithmic axis from 0.001 to 10. Nonzero blocks (left axis, steps): ${NEURON_PATH.map((r) => `${r.count} at λ = ${r.lambda}`).join(', ')}. Optimal value p (right axis, lines): ${NEURON_PATH.map((r) => dec(r.p, 4)).join(', ')}. A dashed vertical line marks λ_max = ${PATH_LAMBDA_MAX} and a dotted horizontal line marks p = ${dec(PATH_VALUE_MAX, 6)}.`}>
        <TickGrid xTicks={logTicks(-3, 1, 1)} yTicks={ticks(0, 12, 2, 0)} xLabel="λ (log scale)" yLabel="nonzero blocks (neurons)" />
        <VLine x={PATH_X(PATH_LAMBDA_MAX)} />
        <HLine y={PATH_VALUE_MAX * P_SCALE} dotted />
        <Curve pts={stepPath(counts)} series="lib-c1" width={2.25} />
        <Curve pts={pvals} series="lib-c2" width={2} />
        {counts.map((p) => (
          <SDot key={`n${p[0]}`} at={p} series="lib-c1" r={5} />
        ))}
        {pvals.map((p) => (
          <SquareMark key={`v${p[0]}`} at={p} series="lib-c2" s={3.5} />
        ))}
        {[0, 0.5, 1, 1.5, 2].map((p) => (
          <PlaneText key={p} at={[1, p * P_SCALE]} anchor="end" offset={[-4, p === 0 ? -4 : 4]} series="lib-c2">{p.toFixed(1)}</PlaneText>
        ))}
        <PlaneText at={[PATH_X(PATH_LAMBDA_MAX), 0.7]} anchor="end" offset={[-6, 0]} className={TXT}>{`λ_max = ${PATH_LAMBDA_MAX}`}</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">nonzero blocks (neurons), left axis: 11, 8, 5, 5, 5, 5, 5, 2, 0 at λ = 0.001 … 3.2 (steps; markers only at the grid points)</LegendItem>
        <LegendItem series="lib-c2">optimal value p, right axis (labels inside the right edge, 0 to 2.0), rising to 0.5‖y‖² = 1.930842 (dotted)</LegendItem>
        <li>dashed vertical line: λ_max = 2.8929, where the network disappears</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f20-3 ───────────────────────── */

const WIDTH_SERIES: Series[] = ['lib-c1', 'lib-c2', 'lib-c3']
const Y_EXP: [number, number] = [Math.log10(0.1), Math.log10(2)]
const Y_TICKS = [0.1, 0.2, 0.5, 1, 2].map((v) => ({ v: Math.log10(v), label: String(v) }))

function F203() {
  return (
    <Fig
      id="f20-3"
      number="20.6"
      title="Gradient training gets stuck for narrow networks; the convex optimum is a floor that no run goes below."
      evidence={['SYNTHESIS']}
      note="Each dot is the final value of one training run from a random start. No run ends below the dashed line, because the convex program gives the best value any network of any width can reach. Runs above the line are stuck at stationary points that are far from optimal."
    >
      <Plane x={[0.4, 3.6]} y={Y_EXP} equal={false} bare aspect={0.7} maxHeight={420} label={`Final regularised objective of ten gradient-descent runs for each width m on a logarithmic axis from 0.1 to 2. ${TRAIN_RUNS.map((r) => `m = ${r.m}: ${reached(r.finals)} of 10 reach the convex optimum ${CONVEX_OPTIMUM}; the others end at ${r.finals.filter((v) => v > CONVEX_OPTIMUM + 1e-4).join(', ') || 'none'}`).join('. ')}. A dashed line marks the convex optimum.`}>
        <TickGrid xTicks={TRAIN_RUNS.map((r, i) => ({ v: i + 1, label: `m = ${r.m}` }))} yTicks={Y_TICKS} yLabel="final objective" />
        <HLine y={Math.log10(CONVEX_OPTIMUM)} width={1.5} />
        {TRAIN_RUNS.map((r, i) => (
          <g key={r.m}>
            {r.finals.map((v, k) => (
              <SDot key={k} at={[i + 1 + (k - 4.5) * 0.05, Math.log10(v)]} series={WIDTH_SERIES[i]} r={4.5} />
            ))}
            <PlaneText at={[i + 1, Y_EXP[1]]} anchor="middle" offset={[0, 14]} className={TXT}>{`${reached(r.finals)}/10`}</PlaneText>
          </g>
        ))}
      </Plane>
      <LegendList>
        {TRAIN_RUNS.map((r, i) => (
          <LegendItem key={r.m} series={WIDTH_SERIES[i]}>{`m = ${r.m}: ${reached(r.finals)}/10 reach optimum`}</LegendItem>
        ))}
        <li>grey dashed line: convex optimum 0.11855; dots are jittered sideways so that runs at the same value stay visible; the count above each column is the number of runs that reach the optimum</li>
      </LegendList>
    </Fig>
  )
}

export function Ch20Visual({ id }: { id: string }) {
  switch (id) {
    case 'i20-1':
      return <I201 />
    case 'f20-1':
      return <F201 />
    case 'i20-2':
      return <I202 />
    case 'f20-2':
      return <F202 />
    case 'f20-4':
      return <F204 />
    case 'f20-3':
      return <F203 />
    default:
      return null
  }
}
