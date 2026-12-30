import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import {
  ActionButton,
  Arrow,
  ButtonRow,
  CircleHandle,
  Dot,
  LegendItem,
  MatrixInput,
  MatrixView,
  ParamPlot,
  Plane,
  PlaneText,
  Poly,
  PolyLine,
  Ring,
  Segment,
  SeriesLine,
  StrictSliderField,
  WidthBox,
  fmt,
  type Vec2,
} from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, type Tick } from '@/components/library/plot-kit'
import { clipLine } from '@/components/library/geometry'
import { Fig, Lines, MarkerSwatch, Panel, PanelGrid, PlaneMarker, type MarkerShape } from './shared'
import {
  DEFAULT_MAT,
  EIGENPOINTS,
  EQUAL_WEIGHTS,
  GOLDEN,
  LEVELS,
  MIN_VAR_WEIGHTS,
  PRESETS,
  REPLICATION,
  SIGMA_EIGEN,
  analyzeChain,
  angleBetween,
  applyMat,
  eigenInfo,
  ellipsePoint,
  fibLogs,
  fibRatios,
  fibReference,
  isAligned,
  replication,
  svdInfo,
  unitVector,
  variance,
  viewHalfWidth,
  type Mat,
} from './math-ch02'

/* ───────────────────────── f2-1 ───────────────────────── */

function F21() {
  const rep = useMemo(() => replication(), [])
  const { bond, stock, call } = REPLICATION
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="Replicating a call option is writing its payoff vector as a combination of the bond and stock payoff vectors."
      note="Each point is a payoff vector (down, up). The call is reached by going −10/17 of the way along the bond arrow and 2/3 of the way along the stock arrow; because the two arrows point in different directions (determinant 3060, rank 2), every payoff in the plane can be reached in exactly one way."
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 300
          return (
      <Plane x={[-80, 140]} y={[-80, 140]} tickStep={20} maxHeight={560} axisLabels={narrow ? ['down', 'up'] : ['payoff in down scenario', 'payoff in up scenario']} label="Payoff plane with the bond arrow to (102, 102), the stock arrow to (90, 120), the call payoff point (0, 20), the scaled arrows minus 10/17 of the bond to (−60, −60) and 2/3 of the stock to (60, 80), and the parallelogram whose far corner is the call">
        <SeriesLine p={[0, 0]} d={[1, 1]} muted dashed width={1} opacity={0.5} />
        <Segment a={rep.bondScaled} b={call} className="stroke-ink-muted" dashed width={1} />
        <Segment a={rep.stockScaled} b={call} className="stroke-ink-muted" dashed width={1} />
        <Arrow to={rep.bondScaled} series="lib-c1" dashed width={2} />
        <Arrow to={rep.stockScaled} series="lib-c2" dashed width={2} />
        <Arrow to={bond} series="lib-c1" width={2.5} />
        <Arrow to={stock} series="lib-c2" width={2.5} />
        <Dot at={call} className="fill-[var(--lib-c3)]" r={6} />
        <PlaneText at={bond} series="lib-c1" offset={[8, 18]}>{narrow ? 'bond' : 'bond (102, 102)'}</PlaneText>
        <PlaneText at={stock} series="lib-c2" anchor="end" offset={[-8, -6]}>{narrow ? 'stock' : 'stock (90, 120)'}</PlaneText>
        <PlaneText at={call} series="lib-c3" offset={[12, 20]}>{narrow ? 'call' : 'call (0, 20)'}</PlaneText>
        <PlaneText at={rep.bondScaled} series="lib-c1" offset={[8, 18]}>{narrow ? '−10/17 bond' : '−10/17 × bond (−60, −60)'}</PlaneText>
        <PlaneText at={rep.stockScaled} series="lib-c2" offset={[10, 20]}>{narrow ? '2/3 stock' : '2/3 × stock (60, 80)'}</PlaneText>
      </Plane>
          )
        }}
      </WidthBox>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Bond arrow and its scaled copy −10/17 × bond (dashed)</LegendItem>
        <LegendItem series="lib-c2">Stock arrow and its scaled copy 2/3 × stock (dashed)</LegendItem>
        <LegendItem series="lib-c3">Call payoff (0, 20), strike 100</LegendItem>
        <li>The faint diagonal marks the riskless payoffs (same in both scenarios).</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

function dirLabel(v: number): string {
  return `λ = ${fmt(v, 4)}`
}

function I21() {
  const [theta, setTheta] = useState(0)
  const [m, setM] = useState<Mat>(DEFAULT_MAT)
  const eig = useMemo(() => eigenInfo(m), [m])
  const svd = useMemo(() => svdInfo(m), [m])
  const R = viewHalfWidth(svd.sigma1)
  const v = unitVector(theta)
  const av = applyMat(m, v)
  const stretch = Math.hypot(av[0], av[1])
  const ang = angleBetween(v, av)
  const aligned = isAligned(ang)
  const singular = Math.abs(eig.det) < 1e-9 && eig.kind !== 'zero'
  const reset = () => {
    setTheta(0)
    setM(DEFAULT_MAT)
  }
  const setMatrix = (rows: number[][]) => setM({ a: rows[0][0], b: rows[0][1], c: rows[1][0], d: rows[1][1] })
  const tick = R > 2.5 ? 1 : 0.5
  const eigText = (): string => {
    switch (eig.kind) {
      case 'zero':
        return 'A = 0: every vector maps to 0'
      case 'complex':
        return `complex eigenvalues ${fmt(eig.complex!.p, 6)} ± ${fmt(eig.complex!.q, 6)}i, no real eigen-direction`
      case 'repeated-scalar':
        return `λ = ${fmt(eig.values[0], 6)} (repeated): every direction is an eigenvector`
      case 'repeated-defective':
        return `λ = ${fmt(eig.values[0], 6)} (repeated): repeated eigenvalue, only one eigen-direction (not diagonalizable)`
      default:
        return `λ₁ = ${fmt(eig.values[0], 6)}, λ₂ = ${fmt(eig.values[1], 6)}`
    }
  }
  const sigmaText = svd.zero ? 'σ₁ = σ₂ = 0' : `σ₁ = ${fmt(svd.sigma1, 6)}, σ₂ = ${fmt(svd.sigma2, 6)}`
  const diff = svd.sigma1 - eig.maxAbs
  const lineEnds = (d: Vec2) => clipLine([0, 0], d, [-R, R], [-R, R])
  return (
    <Fig
      id="i2-1"
      number="2.2"
      kind="Interactive"
      title="As a unit vector goes around the circle, its image under a 2 by 2 matrix traces an ellipse; eigenvectors are where the two arrows line up."
      note="The grey circle holds the unit vectors v; the coloured curve holds their images Av. Dashed lines mark eigen-directions, where Av is parallel to v and the stretch is the eigenvalue; the dotted line marks the direction stretched most, by σ₁."
    >
      <Plane x={[-R, R]} y={[-R, R]} tickStep={tick} maxHeight={520} label={`Unit circle, the image ellipse of A = [${fmt(m.a, 2)}, ${fmt(m.b, 2)}; ${fmt(m.c, 2)}, ${fmt(m.d, 2)}], the unit vector v at ${fmt(theta, 1)} degrees and its image Av = (${fmt(av[0], 4)}, ${fmt(av[1], 4)})`}>
        <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, 2 * Math.PI]} muted width={1.5} />
        <ParamPlot p={(t) => applyMat(m, [Math.cos(t), Math.sin(t)])} t={[0, 2 * Math.PI]} series="lib-c2" width={2.25} />
        {eig.lines.map((l, i) => (
          <SeriesLine key={`e${i}`} p={[0, 0]} d={l.vec} series="lib-c3" dashed width={2} label={dirLabel(l.value)} labelAt={i === 0 ? 0.88 : 0.12} labelAnchor={i === 0 ? 'end' : 'start'} labelOffset={i === 0 ? [-8, -8] : [8, 16]} />
        ))}
        {svd.v1 ? (
          <>
            {(() => {
              const e = lineEnds(svd.v1!)
              return e ? <Curve pts={[e[0], e[1]]} series="lib-c4" dotted width={2.25} /> : null
            })()}
            <PlaneMarker at={svd.av1!} shape="diamond" series="lib-c4" size={4} />
          </>
        ) : null}
        <Arrow to={av} series="lib-c2" width={2.5} />
        <Arrow to={v} series="lib-c1" width={2.5} />
        <CircleHandle angle={theta} onChange={setTheta} label="Unit vector v" series="lib-c1" step={1} shiftStep={15} snap={0.1} />
      </Plane>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">v on the unit circle (drag the dot, or arrow keys)</LegendItem>
        <LegendItem series="lib-c2">Av and the image ellipse</LegendItem>
        <LegendItem series="lib-c3">Eigen-direction lines (dashed), labelled with their eigenvalue</LegendItem>
        <LegendItem series="lib-c4">Maximum-stretch direction v₁ (dotted); its image sits on the long semi-axis (diamond)</LegendItem>
        {R > 2.5 ? <li>View rescaled to ±{fmt(R, 2)} (1.1 σ₁) so the whole ellipse is visible.</li> : null}
      </ul>
      <ButtonRow label="Matrix presets">
        {PRESETS.map((p) => (
          <ActionButton key={p.name} onClick={() => setM(p.m)} pressed={p.m.a === m.a && p.m.b === m.b && p.m.c === m.c && p.m.d === m.d}>
            {p.name}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-5 space-y-5">
        <ControlGrid max={2}>
          <StrictSliderField name="Angle" label="Angle θ of v" value={theta} min={0} max={360} step={0.1} unit="degrees" onChange={setTheta} format={(x) => `${fmt(x, 1)}°`} />
        </ControlGrid>
        <MatrixInput label="A" value={[[m.a, m.b], [m.c, m.d]]} onChange={setMatrix} min={-3} max={3} message="Entries must be between −3 and 3." invalidMessage="Enter a number between −3 and 3." />
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="v" value={`(${fmt(v[0], 4)}, ${fmt(v[1], 4)})`} />
          <Stat label="Av" value={`(${fmt(av[0], 4)}, ${fmt(av[1], 4)})`} />
          <Stat label="stretch ‖Av‖" value={fmt(stretch, 6)} sub={aligned ? 'aligned: Av is parallel to v' : undefined} emphasis={aligned} />
          <Stat label="angle from v to Av" value={ang === null ? '— (Av = 0)' : `${fmt(ang, 2)}°`} />
          <Stat label="trace, determinant" value={`${fmt(eig.trace, 4)}, ${fmt(eig.det, 4)}`} />
          <Stat label="max |λ|" value={fmt(eig.maxAbs, 6)} />
        </StatGrid>
      </div>
      <Lines>
        <p>Eigenvalues: {eigText()}.</p>
        {eig.lines.length > 0 ? (
          <p>
            Eigen-directions: {eig.lines.map((l) => `${fmt(l.angle, 2)}° (λ = ${fmt(l.value, 4)})`).join(' and ')}.
          </p>
        ) : null}
        <p>
          Singular values: {sigmaText}.
          {svd.angle1 !== null ? ` Direction of maximum stretch: ${fmt(svd.angle1, 2)}°.` : ''}
        </p>
        {svd.equal ? <p>All directions stretched equally (σ₁ = σ₂): there is no single direction of maximum stretch.</p> : null}
        {singular ? <p>Singular: the image is a line segment, σ₂ = 0.</p> : null}
        {!svd.zero ? (
          <p>
            max stretch ≥ max |eigenvalue|: difference = σ₁ − max|λ| = {fmt(diff, 6)}
          </p>
        ) : null}
        <p className="text-ink-muted">
          <InlineMath latex={`A^{\\top}A = \\begin{bmatrix} ${fmt(svd.ata[0][0], 4)} & ${fmt(svd.ata[0][1], 4)} \\\\ ${fmt(svd.ata[1][0], 4)} & ${fmt(svd.ata[1][1], 4)} \\end{bmatrix}`} />
        </p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

const F22_GROUPS: { key: string; label: string; shape: MarkerShape; series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'; text: string }[] = [
  { key: 'buysell', label: 'buy/sell', shape: 'circle', series: 'lib-c1', text: 'buy/sell matrix: 1 and 0.5 (converges)' },
  { key: 'fibonacci', label: 'Fibonacci', shape: 'square', series: 'lib-c2', text: 'Fibonacci matrix: φ ≈ 1.618034 and ψ ≈ −0.618034 (φ outside: no limit)' },
  { key: 'rotation', label: 'rotation', shape: 'triangle', series: 'lib-c3', text: 'rotation by 90°: i and −i (on the circle: no limit)' },
  { key: 'alternating', label: 'alternating', shape: 'diamond', series: 'lib-c4', text: 'alternating chain: 1 and −1 (−1 on the circle: no limit)' },
  { key: 'credit', label: 'credit chain', shape: 'cross', series: 'lib-c1', text: 'credit-rating chain (Exercise 14): 1, 0.952470, 0.747530 (converges)' },
]
/** Vertical offsets (plane units) that separate markers sharing a real eigenvalue; leader lines show the true position. */
const F22_DY: Record<string, number> = { buysell: 0.42, credit: -0.62 }

function circlePts(n = 90): Vec2[] {
  return Array.from({ length: n }, (_, i) => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)] as Vec2)
}

function F22() {
  const disk = useMemo(() => circlePts(), [])
  const xTicks: Tick[] = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2].map((v) => ({ v, label: v === 0 ? '0' : String(v).replace('-', '−') }))
  const yTicks: Tick[] = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((v) => ({ v, label: v === 0 ? '0' : String(v).replace('-', '−') }))
  return (
    <Fig
      id="f2-2"
      number="2.3"
      title="Where the eigenvalues lie relative to the unit circle decides where the powers of a diagonalizable matrix go."
      note="Each marker is an eigenvalue in the complex plane. For a diagonalizable matrix, A^k tends to zero when all its eigenvalues are inside the circle, tends to a nonzero limit when they are inside or equal to 1, and has no limit otherwise: the Fibonacci matrix (φ outside), the rotation (±i on the circle) and the alternating chain (−1) have no limit, while the buy/sell and credit chains converge."
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 300
          return (
      <Plane bare x={[-2, 2]} y={[-1.5, 1.5]} maxHeight={520} label="Complex plane with the unit circle and the eigenvalues of the chapter's matrices: buy/sell 1 and 0.5, Fibonacci 1.618 and −0.618, rotation i and −i, alternating chain 1 and −1, shear double eigenvalue 1, credit chain 1, 0.95247 and 0.74753">
        <TickGrid xTicks={xTicks} yTicks={yTicks} xLabel="real part" yLabel="imaginary part" />
        <Segment a={[-2, 0]} b={[2, 0]} className="stroke-ink-muted" width={1.25} />
        <Segment a={[0, -1.5]} b={[0, 1.5]} className="stroke-ink-muted" width={1.25} />
        <Poly pts={disk} series="lib-ink" opacity={0.07} width={1.75} />
        <PlaneText at={[-0.55, 0.35]} anchor="middle">{narrow ? 'die out' : 'pieces die out'}</PlaneText>
        <PlaneText at={[1.45, 1.3]} anchor="middle">{narrow ? 'grows' : 'no limit (grows)'}</PlaneText>
        <PlaneText at={[0, -1]} anchor="middle" offset={[0, 40]}>{narrow ? 'no limit' : 'on the circle: no limit'}</PlaneText>
        {narrow ? null : <PlaneText at={[0, -1]} anchor="middle" offset={[0, 56]}>unless the eigenvalue is exactly 1</PlaneText>}
        {EIGENPOINTS.map((p, i) => {
          const g = F22_GROUPS.find((x) => x.key === p.matrix)
          if (!g) return null
          const dy = F22_DY[p.matrix] ?? 0
          const shifted = dy !== 0 && p.re !== 0
          return (
            <g key={i}>
              {shifted ? <Segment a={[p.re, 0]} b={[p.re, dy]} className="stroke-ink-muted" dashed width={1} /> : null}
              {p.matrix === 'alternating' && p.re === 1 ? <Segment a={[1, 0]} b={[1, -0.3]} className="stroke-ink-muted" dashed width={1} /> : null}
              <PlaneMarker at={[p.re, p.matrix === 'alternating' && p.re === 1 ? -0.3 : p.im + dy]} shape={g.shape} series={g.series} size={5} title={`${g.label}: ${fmt(p.re, 6)}${p.im ? (p.im > 0 ? ' + i' : ' − i') : ''}`} />
            </g>
          )
        })}
        <Ring at={[1, 0]} series="lib-ink" r={13} width={1.75} />
        <PlaneMarker at={[1, 0]} shape="star" series="lib-c3" size={5} title="shear J2: double eigenvalue 1" />
        <PlaneText at={[1, 0]} offset={[18, 24]}>{narrow ? '1' : '1: stays'}</PlaneText>
      </Plane>
          )
        }}
      </WidthBox>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        {F22_GROUPS.map((g) => (
          <li key={g.key} className="flex items-baseline gap-2">
            <MarkerSwatch shape={g.shape} series={g.series} />
            <span>{g.text}</span>
          </li>
        ))}
        <li className="flex items-baseline gap-2">
          <MarkerSwatch shape="star" series="lib-c3" />
          <span>shear J₂: double eigenvalue 1, not diagonalizable: Theorem 2.4 does not apply</span>
        </li>
        <li>Markers sharing a real eigenvalue are shifted vertically; the dashed leader line marks the true position on the real axis.</li>
        <li>Inside the unit circle pieces die out; outside there is no limit; on the circle there is no limit either, unless the eigenvalue is exactly 1, which stays.</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

function F23() {
  const ratios = useMemo(() => fibRatios(15), [])
  const logs = useMemo(() => fibLogs(20), [])
  const ratioPts = ratios.map((r, i) => [i + 1, r] as Vec2)
  const logPts = logs.map((l, i) => [i + 1, l] as Vec2)
  return (
    <Fig
      id="f2-3"
      number="2.4"
      title="Ratios of consecutive Fibonacci numbers zig-zag onto the golden ratio, and the numbers themselves grow by a factor of about 1.618 per step."
      note="Left, the ratio of consecutive Fibonacci numbers against k; it alternates around the golden ratio because ψ^k changes sign, and the error shrinks by a factor of about 0.382 per step. Right, ln F_k against k; the points lie on a straight line of slope ln φ, the signature of growth by the constant factor φ."
    >
      <PanelGrid>
        <Panel title="ratio F(k+1)/F(k)">
          <Plane x={[0, 16]} y={[0.9, 2.1]} equal={false} aspect={0.8} tickStep={[2, 0.3]} axisLabels={['k', 'F(k+1)/F(k)']} label="Ratios of consecutive Fibonacci numbers for k from 1 to 15 alternating around the golden ratio 1.618034 and converging to it">
            <HLine y={GOLDEN} series="lib-c2" />
            <PolyLine pts={ratioPts} series="lib-c1" width={1.25} />
            {ratioPts.map((p) => (
              <Dot key={p[0]} at={p} className="fill-[var(--lib-c1)]" r={3.5} />
            ))}
            <PlaneText at={[15.8, GOLDEN]} anchor="end" series="lib-c2" offset={[0, 26]}>φ = 1.618034</PlaneText>
          </Plane>
        </Panel>
        <Panel title="log of F(k)">
          <Plane x={[0, 21]} y={[-0.5, 9]} equal={false} aspect={0.8} tickStep={[5, 1]} axisLabels={['k', 'ln F(k)']} label="The natural logarithm of the Fibonacci numbers for k from 1 to 20 lying on a straight line of slope ln phi, 0.4812">
            <SeriesLine p={[0, -0.804719]} d={[1, 0.481212]} series="lib-c2" width={2} label="slope ln φ = 0.4812" labelAt={0.55} labelAnchor="end" labelOffset={[-8, -10]} />
            {logPts.map((p) => (
              <Dot key={p[0]} at={p} className="fill-[var(--lib-c1)]" r={3.5} />
            ))}
          </Plane>
          <p className="mt-2 text-sm text-ink-muted">
            Reference line: ln(φ^k/√5) = {fmt(Math.log(GOLDEN), 4)} k − {fmt(0.5 * Math.log(5), 4)}; e.g. ln F₁₀ = {fmt(logs[9], 6)}, ln F₂₀ = {fmt(logs[19], 6)} (line at k = 10: {fmt(fibReference(10), 6)}).
          </p>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f2-4 ───────────────────────── */

const LOG_TICKS: Tick[] = [-7, -6, -5, -4, -3, -2, -1, 0].map((e) => ({ v: e, label: e === 0 ? '1' : `10${String(e).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])}` }))

function F24() {
  const left = useMemo(() => {
    const buy: Vec2[] = []
    const sell: Vec2[] = []
    for (let t = 0; t <= 10; t++) {
      buy.push([t, 0.6 + 0.4 * 0.5 ** t])
      sell.push([t, 0.6 - 0.6 * 0.5 ** t])
    }
    return { buy, sell }
  }, [])
  const right = useMemo(() => {
    const buy: Vec2[] = []
    const sell: Vec2[] = []
    for (let t = 0; t <= 20; t++) {
      buy.push([t, Math.log10(0.4 * 0.5 ** t)])
      sell.push([t, Math.log10(0.6 * 0.5 ** t)])
    }
    return { buy, sell }
  }, [])
  const xTicksR: Tick[] = [0, 5, 10, 15, 20].map((v) => ({ v, label: String(v) }))
  const xTicksL: Tick[] = [0, 2, 4, 6, 8, 10].map((v) => ({ v, label: String(v) }))
  const yTicksL: Tick[] = [0, 0.2, 0.4, 0.6, 0.8, 1].map((v) => ({ v, label: String(v) }))
  return (
    <Fig
      id="f2-4"
      number="2.5"
      title="From either starting order, the probability that the next order is a buy converges to 0.6, and the gap halves every step."
      note="Left, the probability that order t is a buy, starting from a buy (falling) or from a sell (rising). Right, the distance to the stationary value 0.6 on a logarithmic scale: two parallel straight lines that fall by a factor of 2 per step, the eigenvalue 0.5 made visible."
    >
      <PanelGrid>
        <Panel title="buy probability π₁(t)">
          <Plane bare equal={false} x={[-0.5, 10.5]} y={[0, 1]} aspect={0.8} label="Probability that order t is a buy for t from 0 to 10: from a buy it falls from 1, from a sell it rises from 0, both converging to the stationary value 0.6">
            <TickGrid xTicks={xTicksL} yTicks={yTicksL} xLabel="t" yLabel="π₁(t)" />
            <HLine y={0.6} series="lib-c3" />
            <PolyLine pts={left.buy} series="lib-c1" width={1.5} />
            <PolyLine pts={left.sell} series="lib-c2" width={1.5} />
            {left.buy.map((p) => (
              <PlaneMarker key={`b${p[0]}`} at={p} shape="circle" series="lib-c1" size={3.8} />
            ))}
            {left.sell.map((p) => (
              <PlaneMarker key={`s${p[0]}`} at={p} shape="square" series="lib-c2" size={3.5} />
            ))}
            <PlaneText at={[10.4, 0.6]} anchor="end" series="lib-c3" offset={[0, -8]}>π₁* = 0.6</PlaneText>
          </Plane>
        </Panel>
        <Panel title="distance |π₁(t) − 0.6| (log scale)">
          <Plane bare equal={false} x={[-0.5, 20.5]} y={[-7, 0]} aspect={0.8} label="Distance of the buy probability to 0.6 on a logarithmic scale for t from 0 to 20: two parallel straight lines falling by a factor of two per step, the from-buy line crossing 10 to the minus 6 between t = 18 and t = 19">
            <TickGrid xTicks={xTicksR} yTicks={LOG_TICKS} xLabel="t" yLabel="distance" />
            <HLine y={-6} dotted />
            <PolyLine pts={right.buy} series="lib-c1" width={1.5} />
            <PolyLine pts={right.sell} series="lib-c2" width={1.5} />
            {right.buy.map((p) => (
              <PlaneMarker key={`b${p[0]}`} at={p} shape="circle" series="lib-c1" size={3.3} />
            ))}
            {right.sell.map((p) => (
              <PlaneMarker key={`s${p[0]}`} at={p} shape="square" series="lib-c2" size={3} />
            ))}
            <PlaneText at={[20.4, -6]} anchor="end" offset={[0, 16]}>10⁻⁶</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li className="flex items-baseline gap-2">
          <MarkerSwatch shape="circle" series="lib-c1" />
          <span>from a buy: π₁(t) = 0.6 + 0.4 · 0.5^t (distance 0.4 · 0.5^t)</span>
        </li>
        <li className="flex items-baseline gap-2">
          <MarkerSwatch shape="square" series="lib-c2" />
          <span>from a sell: π₁(t) = 0.6 − 0.6 · 0.5^t (distance 0.6 · 0.5^t)</span>
        </li>
        <LegendItem series="lib-c3">stationary value π₁* = 0.6 (dashed); the dotted line marks the tolerance 10⁻⁶, crossed by the from-buy series between t = 18 (1.53 × 10⁻⁶) and t = 19 (7.63 × 10⁻⁷)</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

const CH_DEF = { a: 0.8, b: 0.3, p0: 1, T: 20 }

function EigenInset({ lambda2 }: { lambda2: number }) {
  return (
    <WidthBox>
      {(width) => {
        const w = Math.max(200, width)
        const l = 26
        const r = w - 26
        const sx = (v: number) => l + ((v + 1) / 2) * (r - l)
        const y = 28
        return (
          <svg width={w} height={62} viewBox={`0 0 ${w} 62`} role="img" aria-label={`The two eigenvalues on the real interval from −1 to 1: 1 and λ₂ = ${fmt(lambda2, 4)}`} className="block max-w-full select-none">
            <line x1={sx(-1)} x2={sx(1)} y1={y} y2={y} className="stroke-ink-muted" strokeWidth={1.5} />
            {[-1, 0, 1].map((t) => (
              <g key={t}>
                <line x1={sx(t)} x2={sx(t)} y1={y - 4} y2={y + 4} className="stroke-ink-muted" strokeWidth={1.25} />
                <text x={sx(t)} y={y + 22} textAnchor="middle" className="fill-ink-muted text-[11px]">{t === -1 ? '−1' : String(t)}</text>
              </g>
            ))}
            <circle cx={sx(1)} cy={y} r={6} style={{ fill: 'var(--lib-c3)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            <text x={sx(1)} y={y - 12} textAnchor="end" className="fill-ink text-[11px]" style={{ fill: 'var(--lib-c3)' }}>1</text>
            <circle cx={sx(lambda2)} cy={y} r={6} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            <text x={sx(lambda2)} y={y - 12} textAnchor={lambda2 > 0.6 ? 'end' : 'middle'} className="text-[11px]" style={{ fill: 'var(--lib-c2)' }}>{`λ₂ = ${fmt(lambda2, 2)}`}</text>
          </svg>
        )
      }}
    </WidthBox>
  )
}

function I22() {
  const [a, setA] = useState(CH_DEF.a)
  const [b, setB] = useState(CH_DEF.b)
  const [p0, setP0] = useState(CH_DEF.p0)
  const [T, setT] = useState(CH_DEF.T)
  const res = useMemo(() => analyzeChain({ a, b, p0, T }), [a, b, p0, T])
  const reset = () => {
    setA(CH_DEF.a)
    setB(CH_DEF.b)
    setP0(CH_DEF.p0)
    setT(CH_DEF.T)
  }
  const pts = useMemo(() => res.traj.map((p, t) => [t, p] as Vec2), [res.traj])
  const stepsText = res.steps === null ? '—' : res.steps === 'never' ? 'never' : res.already ? '0 (already stationary)' : String(res.steps)
  const pi = res.stationary
  const piText = pi === null ? 'not unique' : `(${fmt(pi, 4)}, ${fmt(1 - pi, 4)})`
  const markerSize = T > 40 ? 2.6 : 3.6
  return (
    <Fig
      id="i2-2"
      number="2.6"
      kind="Interactive"
      title="Set the transition probabilities of a two-state chain and watch the trajectory, the second eigenvalue and the stationary distribution move together."
      note="The points show the probability that order t is a buy. The dashed line is the stationary value b/(1 − a + b); the distance to it is multiplied by the second eigenvalue a − b at every step, so convergence is fast when |a − b| is small and disappears when a − b = ±1."
    >
      <Plane bare equal={false} x={[-0.02 * T, T + 0.02 * T]} y={[0, 1]} aspect={0.55} label={`Buy probability against t from 0 to ${T} for a = ${fmt(a, 2)}, b = ${fmt(b, 2)}, starting at ${fmt(p0, 2)}, with the stationary value ${pi === null ? 'not unique' : fmt(pi, 4)}`}>
        <TickGrid xTicks={niceInts(T)} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1].map((v) => ({ v, label: String(v) }))} xLabel="t" yLabel="π₁(t)" />
        {pi !== null ? <Poly pts={[[0, pi - 0.001], [T, pi - 0.001], [T, pi + 0.001], [0, pi + 0.001]]} series="lib-c3" opacity={0.25} width={0.5} /> : null}
        {pi !== null ? <HLine y={pi} series="lib-c3" /> : null}
        <PolyLine pts={pts} series="lib-c1" width={1.5} />
        {pts.map((p) => (
          <Dot key={p[0]} at={p} className="fill-[var(--lib-c1)]" r={markerSize} />
        ))}
        {pi !== null ? (
          <PlaneText at={[T, pi]} anchor="end" series="lib-c3" offset={[-4, pi > 0.5 ? 18 : -8]}>{`π₁* = ${fmt(pi, 4)}`}</PlaneText>
        ) : null}
      </Plane>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">π₁(t), computed by iterating π(t+1) = Aπ(t)</LegendItem>
        <LegendItem series="lib-c3">Stationary buy probability π₁* (dashed) with a band of half-width 10⁻³</LegendItem>
      </ul>
      <div className="mt-4 max-w-md">
        <p className="label-mono mb-1 text-ink-muted">eigenvalues on [−1, 1]</p>
        <EigenInset lambda2={res.lambda2} />
      </div>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="a" label="a = P(buy | buy)" value={a} min={0} max={1} step={0.01} onChange={setA} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="b" label="b = P(buy | sell)" value={b} min={0} max={1} step={0.01} onChange={setB} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="π₁(0)" label="Starting buy probability π₁(0)" value={p0} min={0} max={1} step={0.01} onChange={setP0} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="T" label="Horizon T" value={T} min={5} max={60} step={1} unit="steps" onChange={setT} format={(v) => String(v)} />
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={reset} />
        </div>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Matrix A" value={<MatrixView m={[[a, b], [1 - a, 1 - b]]} digits={2} />} />
          <Stat label="λ₂ = a − b" value={fmt(res.lambda2, 4)} />
          <Stat label="π*" value={piText} />
          <Stat label="π₁(5)" value={fmt(res.at5, 6)} />
          <Stat label={`π₁(${T})`} value={fmt(res.atT, 6)} />
          <Stat label="steps to within 10⁻⁶" value={stepsText} emphasis />
        </StatGrid>
      </div>
      <Lines>
        {res.kind === 'identity' ? <p>A = I: every distribution is stationary; the chain stays where it starts.</p> : null}
        {res.kind === 'alternating' ? <p>Alternating (periodic) chain: λ₂ = −1, no limit.</p> : null}
        {res.kind === 'instant' ? <p>λ₂ = 0: converges in one step.</p> : null}
        {res.lambda2 < 0 && res.kind !== 'identity' ? <p>The trajectory overshoots and alternates around π₁*.</p> : null}
        {res.steps !== null && res.steps !== 'never' && !res.already && res.steps > T ? <p>The tolerance is reached at t = {res.steps}, beyond the horizon T = {T}.</p> : null}
      </Lines>
    </Fig>
  )
}

function niceInts(T: number): Tick[] {
  const step = T <= 12 ? 1 : T <= 25 ? 5 : T <= 50 ? 10 : 10
  const out: Tick[] = []
  for (let v = 0; v <= T; v += step) out.push({ v, label: String(v) })
  return out
}

/* ───────────────────────── f2-5 ───────────────────────── */

function F25() {
  const ellipses = useMemo(
    () =>
      LEVELS.map((c) => {
        const pts: Vec2[] = Array.from({ length: 181 }, (_, i) => ellipsePoint(c, (2 * Math.PI * i) / 180))
        return { c, pts }
      }),
    [],
  )
  const q1 = SIGMA_EIGEN.big.vec
  const q2 = SIGMA_EIGEN.small.vec
  return (
    <Fig
      id="f2-5"
      number="2.7"
      title="Level curves of portfolio variance are ellipses aligned with the eigenvectors of the covariance matrix."
      note="Each ellipse joins the weight vectors with the same portfolio variance. The long axes lie along the safe eigenvector (2, −1)/√5, where variance grows slowly; the budget line first touches the ellipse of variance 0.04 at (2/3, 1/3), the least risky fully invested portfolio, which is not itself an eigenvector."
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 300
          return (
      <Plane x={[-1.5, 1.5]} y={[-1.5, 1.5]} tickStep={0.5} maxHeight={560} axisLabels={['w₁', 'w₂']} label="Level curves of the portfolio variance for covariance matrix [0.05, 0.02; 0.02, 0.08]: ellipses for variance 0.01, 0.02, 0.04, 0.06 and 0.09 with long axes along the safe eigenvector (2, −1), the riskiest and safest directions, the budget line w1 + w2 = 1 and the minimum-variance portfolio (2/3, 1/3)">
        {ellipses.map(({ c, pts }) => (
          <Curve key={c} pts={pts} series="lib-c1" width={c === 0.04 ? 3.25 : 1.5} />
        ))}
        {ellipses.filter(({ c }) => !narrow || c === 0.01 || c === 0.04 || c === 0.09).map(({ c }) => {
          const r = Math.sqrt(c / 0.04)
          return (
            <PlaneText key={`l${c}`} at={[-q2[0] * r, -q2[1] * r]} anchor="end" offset={[-4, -4]} series="lib-c1">{narrow ? String(c) : `c = ${c}`}</PlaneText>
          )
        })}
        <SeriesLine p={[0, 0]} d={q1} series="lib-c2" width={2} label={narrow ? 'λ = 0.09' : 'riskiest direction, λ = 0.09'} labelAt={0.93} labelAnchor="end" labelOffset={[-8, 6]} />
        <SeriesLine p={[0, 0]} d={q2} series="lib-c3" width={2} label={narrow ? 'λ = 0.04' : 'safest direction, λ = 0.04'} labelAt={0.93} labelAnchor="end" labelOffset={[-6, 18]} />
        <SeriesLine p={[1, 0]} d={[1, -1]} muted dashed width={1.5} label={narrow ? 'w₁ + w₂ = 1' : 'fully invested: w₁ + w₂ = 1'} labelAt={0.12} labelOffset={[10, 14]} />
        <PlaneMarker at={MIN_VAR_WEIGHTS} shape="circle" series="lib-c4" size={5.5} />
        <PlaneMarker at={EQUAL_WEIGHTS} shape="ring" series="lib-c4" size={5.5} />
        <PlaneText at={MIN_VAR_WEIGHTS} series="lib-c4" offset={[12, 18]}>{`${narrow ? 'min' : 'min variance'} ${fmt(variance(MIN_VAR_WEIGHTS), 2)}`}</PlaneText>
        <PlaneText at={EQUAL_WEIGHTS} series="lib-c4" anchor="end" offset={[-12, -10]}>{`${narrow ? 'equal' : 'equal weights'} ${fmt(variance(EQUAL_WEIGHTS), 4)}`}</PlaneText>
      </Plane>
          )
        }}
      </WidthBox>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Level curves wᵀΣw = c, from the inside out: c = 0.01, 0.02, 0.04 (thick), 0.06, 0.09</LegendItem>
        <LegendItem series="lib-c2">Riskiest direction: eigenvector q₁ = (1, 2)/√5, eigenvalue 0.09</LegendItem>
        <LegendItem series="lib-c3">Safest direction: eigenvector q₂ = (2, −1)/√5, eigenvalue 0.04</LegendItem>
        <li>The dashed line w₁ + w₂ = 1 is the fully invested budget.</li>
        <LegendItem series="lib-c4">Minimum-variance portfolio (2/3, 1/3), variance 0.04; hollow: equal weights (0.5, 0.5), variance 0.0425</LegendItem>
      </ul>
    </Fig>
  )
}

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21 />
    case 'i2-1':
      return <I21 />
    case 'f2-2':
      return <F22 />
    case 'f2-3':
      return <F23 />
    case 'f2-4':
      return <F24 />
    case 'i2-2':
      return <I22 />
    case 'f2-5':
      return <F25 />
    default:
      return null
  }
}
