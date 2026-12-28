import { useMemo, useState, type ReactNode } from 'react'
import { ResetButton, Toggle } from '@/components/long-form/chart-kit'
import {
  ActionButton,
  AngleArc,
  Arrow,
  ButtonRow,
  CircleHandle,
  Dot,
  LegendItem,
  MatrixInput,
  ParamPlot,
  Plane,
  PlaneText,
  usePlane,
  PolyLine,
  Segment,
  SeriesLine,
  StrictSliderField,
  fmt,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import {
  A_OPENING,
  circleImage,
  clipFactor,
  diagonalizeSteps,
  eigen2,
  eigenStatus,
  eigenSumProduct,
  fibonacciVectors,
  I111_DEFAULT,
  I111_LIMIT,
  I111_PRESETS,
  maxStretch,
  nextEigenAngle,
  parallelStatus,
  PHI,
  populationRatio,
  probe,
  PSI,
  Q_ROT90,
  T_DEFECTIVE,
  THREE_I,
  unitVectors,
  type Mat2,
} from './math-ch11'

const onOff = [
  { value: 'on', label: 'On' },
  { value: 'off', label: 'Off' },
]
const TAU = 2 * Math.PI
const pair = (v: number[], d = 3): string => `(${v.map((x) => fmt(x, d)).join(', ')})`

/** The sixteen unit vectors (thin muted arrows) with their images; `emph` decides which images get a colour. */
function UnitImages({ A, colourOf }: { A: Mat2; colourOf: (m: number, tDeg: number) => 'lib-c1' | 'lib-c2' | 'lib-c3' }) {
  const vs = useMemo(() => unitVectors(A), [A])
  return (
    <>
      {vs.map((v) => (
        <Arrow key={`x${v.m}`} to={v.x} muted width={1} />
      ))}
      {vs.map((v) => {
        const s = colourOf(v.m, v.tDeg)
        return <Arrow key={`a${v.m}`} to={v.Ax} series={s} width={s === 'lib-c3' ? 1.5 : 2.5} />
      })}
    </>
  )
}

/* ───────────────────────── f11-1 ───────────────────────── */

/** In-plane "Ax = 3x" / "Ax = x" tags; in a very narrow plane they would collide, so the legend below carries them. */
function EigenTags() {
  const { width } = usePlane()
  if (width < 360) return null
  return (
    <>
      <PlaneText at={[(3 * Math.SQRT2) / 2, (3 * Math.SQRT2) / 2]} series="lib-c1" anchor="start" offset={[8, 18]}>Ax = 3x</PlaneText>
      <PlaneText at={[-(3 * Math.SQRT2) / 2, -(3 * Math.SQRT2) / 2]} series="lib-c1" anchor="end" offset={[-8, -8]}>Ax = 3x</PlaneText>
      <PlaneText at={[-Math.SQRT1_2, Math.SQRT1_2]} series="lib-c2" anchor="end" offset={[-8, -8]}>Ax = x</PlaneText>
      <PlaneText at={[Math.SQRT1_2, -Math.SQRT1_2]} series="lib-c2" anchor="start" offset={[8, 18]}>Ax = x</PlaneText>
    </>
  )
}

function F111() {
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="Most vectors are turned by A; the eigenvectors only stretch."
      note="Grey arrows are unit vectors x around the circle; coloured arrows are their images Ax under A = [[2, 1], [1, 2]], and the dashed ellipse is the image of the whole circle. Almost every image points in a new direction. Along the dashed line y = x the image is three times x, and along y = −x the image is x itself: those are the eigenvectors, with eigenvalues 3 and 1."
    >
      <Plane
        x={[-3.5, 3.5]}
        y={[-3.5, 3.5]}
        tickStep={1}
        maxHeight={520}
        label="Plane with sixteen unit vectors around the unit circle and their images under A = [[2, 1], [1, 2]]. Along the line y = x the image is 3x, along y = −x the image equals x; all other images point in new directions. The image of the circle is an ellipse with semi-axis 3 along (1, 1) and 1 along (1, −1)."
      >
        <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, TAU]} muted width={1} />
        <ParamPlot p={(t) => circleImage(A_OPENING, t)} t={[0, TAU]} muted dashed width={1.5} />
        <SeriesLine p={[0, 0]} d={[1, 1]} series="lib-c1" dashed width={1.75} label="λ = 3: direction (1, 1)" labelAt={0.97} labelAnchor="end" labelOffset={[-6, -10]} />
        <SeriesLine p={[0, 0]} d={[1, -1]} series="lib-c2" dashed width={1.75} label="λ = 1: direction (1, −1)" labelAt={0.03} labelAnchor="start" labelOffset={[8, 16]} />
        <UnitImages A={A_OPENING} colourOf={(m) => (m === 2 || m === 10 ? 'lib-c1' : m === 6 || m === 14 ? 'lib-c2' : 'lib-c3')} />
        <EigenTags />
      </Plane>
      <LegendList>
        <LegendItem series="lib-ink">x (unit vectors, thin grey arrows) and the unit circle</LegendItem>
        <LegendItem series="lib-c3">Ax, the images of the other twelve unit vectors</LegendItem>
        <LegendItem series="lib-c1">eigen-directions: Ax = 3x along (1, 1); Ax = x along (1, −1) (c2)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i11-1 ───────────────────────── */

const HALF = 6

function I111() {
  const [A, setA] = useState<number[][]>(I111_DEFAULT.A.map((r) => r.slice()))
  const [theta, setTheta] = useState(I111_DEFAULT.theta)
  const [showImage, setShowImage] = useState(true)
  const [showLines, setShowLines] = useState(true)
  const M = A as Mat2
  const e = useMemo(() => eigen2(M), [M])
  const p = useMemo(() => probe(M, theta), [M, theta])
  const status = eigenStatus(e, fmt)
  const sp = eigenSumProduct(e)
  const next = nextEigenAngle(M, theta)
  const jumpOff = e.kind === 'complex'
  const jumpDisabled = next === null
  const reset = () => {
    setA(I111_DEFAULT.A.map((r) => r.slice()))
    setTheta(I111_DEFAULT.theta)
    setShowImage(true)
    setShowLines(true)
  }
  const f = clipFactor(p.Ax, HALF)
  const clipped = f < 1
  const tip: Vec2 = [p.Ax[0] * f, p.Ax[1] * f]
  const arcStart = Math.atan2(p.x[1], p.x[0])
  const cNum = 'font-mono'
  return (
    <Fig
      id="i11-1"
      number="11.2"
      kind="Interactive"
      title="Eigenvector explorer: turn a unit vector x and watch when Ax lines up with it."
      note="Drag the unit vector x around the circle; the coloured arrow is Ax. Where Ax lines up with x, x is an eigenvector and the length ratio (with sign) is the eigenvalue; the dashed lines show all such directions. The trace and determinant readouts predict what you will find: two lines, one line, every line, or (for rotations) none at all."
    >
      <ButtonRow label="Presets">
        {I111_PRESETS.map((pr) => (
          <ActionButton key={pr.id} onClick={() => setA(pr.A.map((r) => r.slice()))}>
            {pr.label}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <MatrixInput label="A" value={A} onChange={setA} min={I111_LIMIT.min} max={I111_LIMIT.max} message="enter a number between −5 and 5" invalidMessage="enter a number between −5 and 5" />
      </div>
      {e.kind === 'complex' ? (
        <p role="status" className="mt-3 rounded-sm border border-accent/60 bg-accent-soft px-3 py-2 text-sm font-semibold text-ink">
          complex eigenvalues: every real direction turns
        </p>
      ) : null}
      <div className="mt-4">
        <Plane
          x={[-HALF, HALF]}
          y={[-HALF, HALF]}
          tickStep={1}
          maxHeight={480}
          label={`Plane with the unit vector x = ${pair(p.x)} on the unit circle and its image Ax = ${pair(p.Ax)}. ${parallelStatus(p, fmt)}`}
        >
          <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, TAU]} muted width={1} />
          {showImage ? <ParamPlot p={(t) => circleImage(M, t)} t={[0, TAU]} samples={240} muted dashed width={1.5} /> : null}
          {showLines && e.kind === 'real' ? (
            <>
              <SeriesLine p={[0, 0]} d={[Math.cos((e.directions[0] * Math.PI) / 180), Math.sin((e.directions[0] * Math.PI) / 180)]} series="lib-c1" dashed width={1.75} label={`λ1 = ${fmt(e.lambdas[0])}`} labelAt={0.9} labelOffset={[6, -8]} />
              <SeriesLine p={[0, 0]} d={[Math.cos((e.directions[1] * Math.PI) / 180), Math.sin((e.directions[1] * Math.PI) / 180)]} series="lib-c2" dashed width={1.75} label={`λ2 = ${fmt(e.lambdas[1])}`} labelAt={0.9} labelOffset={[6, -8]} />
            </>
          ) : null}
          {showLines && e.kind === 'repeated-line' ? (
            <SeriesLine p={[0, 0]} d={[Math.cos((e.directions[0] * Math.PI) / 180), Math.sin((e.directions[0] * Math.PI) / 180)]} series="lib-c1" dashed width={1.75} label={`λ = ${fmt(e.lambdas[0])}`} labelAt={0.9} labelOffset={[6, -8]} />
          ) : null}
          {p.angleDeg !== null && !p.parallel ? <AngleArc from={arcStart} sweep={(p.angleDeg * Math.PI) / 180} r={0.55} series="lib-ink" width={1.5} /> : null}
          <Arrow to={p.x} series="lib-ink" width={2.5} />
          <Arrow to={tip} series={p.parallel ? 'lib-c1' : 'lib-c3'} width={3} />
          {p.parallel && p.lambda !== null ? (
            <PlaneText at={tip} series="lib-c1" anchor={tip[0] > 1 ? 'end' : 'start'} offset={[tip[0] > 1 ? -10 : 10, tip[1] > 4.5 ? 20 : -10]}>
              {`Ax = λx, λ ≈ ${fmt(p.lambda)}`}
            </PlaneText>
          ) : null}
          {clipped ? <Dot at={tip} className="fill-[var(--lib-c3)]" r={5} /> : null}
          <CircleHandle angle={theta} onChange={setTheta} label="Unit vector x" series="lib-ink" />
        </Plane>
      </div>
      <div className="mt-4">
        <StrictSliderField name="θ" message="θ must be between 0 and 360 degrees" label="Angle θ of x" value={theta} min={0} max={360} step={1} unit="degrees" onChange={setTheta} format={(v) => `${fmt(v, 1)} degrees`} />
      </div>
      <ButtonRow label="Controls">
        <span title={jumpOff ? 'no real eigen-direction' : jumpDisabled ? 'every direction is already an eigenvector' : undefined}>
          <ActionButton disabled={jumpDisabled} onClick={() => next !== null && setTheta(next)}>
            Jump to next eigenvector
          </ActionButton>
        </span>
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Show image of the unit circle
          <Toggle label="Show image of the unit circle" options={onOff} value={showImage ? 'on' : 'off'} onChange={(x) => setShowImage(x === 'on')} />
        </span>
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Show eigenvector lines
          <Toggle label="Show eigenvector lines" options={onOff} value={showLines ? 'on' : 'off'} onChange={(x) => setShowLines(x === 'on')} />
        </span>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p className={cNum}>x = {pair(p.x)}, Ax = {pair(p.Ax)}, |Ax| = {fmt(p.normAx, 3)}</p>
        <p className={cNum}>Angle from x to Ax: {p.angleDeg === null ? '—' : `${fmt(p.angleDeg, 1)}°`}</p>
        <p className={cNum}>trace T = {fmt(e.T)}, det D = {fmt(e.D)}, T² − 4D = {fmt(e.delta)}</p>
        <p className="font-semibold">{status.text}</p>
        {status.directions ? <p className={cNum}>{status.directions}</p> : null}
        <p className={p.parallel ? 'font-semibold' : undefined} style={p.parallel ? { color: 'var(--lib-c1)' } : undefined}>
          {parallelStatus(p, fmt)}
        </p>
        {sp ? (
          <p className={cNum}>
            λ1 + λ2 = {fmt(sp.sum)} = T, λ1·λ2 = {fmt(sp.product)} = D
          </p>
        ) : null}
        {clipped ? <p className="text-xs text-ink-muted">Ax extends beyond the window; readouts are exact</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f11-2 ───────────────────────── */

function BehaviourPanel({ k }: { k: 0 | 1 | 2 }) {
  const A = [Q_ROT90, T_DEFECTIVE, THREE_I][k]
  const titles = ['Q = rotation by 90°', 'T = [[3, 2], [0, 3]]', '3I']
  const notes = ['eigenvalues ±i: no real eigenvector', 'eigenvalue 3 twice, one line of eigenvectors', 'eigenvalue 3 twice, every line']
  const labels = [
    'Plane with sixteen unit vectors and their images under the 90 degree rotation: every image is perpendicular to its vector and the image of the circle is the circle, so no direction is kept',
    `Plane with sixteen unit vectors and their images under T = [[3, 2], [0, 3]]: only horizontal vectors keep their direction (images (3, 0) and (−3, 0)); the longest image has length ${fmt(maxStretch(T_DEFECTIVE), 3)}`,
    'Plane with sixteen unit vectors and their images under 3I: every image is three times its vector, so every direction is kept',
  ]
  return (
    <Panel title={titles[k]} footer={<p>{notes[k]}</p>}>
      <Plane x={[-4.5, 4.5]} y={[-4.5, 4.5]} tickStep={1} maxHeight={300} label={labels[k]}>
        <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, TAU]} muted width={1} />
        <ParamPlot p={(t) => circleImage(A, t)} t={[0, TAU]} muted dashed width={1.5} />
        {k === 1 ? <SeriesLine p={[0, 0]} d={[1, 0]} series="lib-c1" dashed width={1.75} label="only eigen-direction: λ = 3" labelAt={0.05} labelAnchor="start" labelOffset={[6, -8]} /> : null}
        <UnitImages A={A} colourOf={(m) => (k === 2 || (k === 1 && (m === 0 || m === 8)) ? 'lib-c1' : 'lib-c3')} />
      </Plane>
    </Panel>
  )
}

function F112() {
  return (
    <Fig
      id="f11-2"
      number="11.3"
      title="Three ways a matrix can treat directions: none kept, one line kept, every line kept."
      note="Grey arrows are unit vectors and coloured arrows their images. The rotation turns every vector by 90°, so no real direction survives. T stretches and shears: only horizontal vectors keep their direction, although the eigenvalue 3 is repeated. 3I has the same repeated eigenvalue and keeps every direction."
    >
      <PanelGrid cols={3}>
        <BehaviourPanel k={0} />
        <BehaviourPanel k={1} />
        <BehaviourPanel k={2} />
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c3">images Ax that point in a new direction</LegendItem>
        <LegendItem series="lib-c1">images that stay on the eigen-direction (T: t = 0° and 180°; 3I: all)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f11-3 ───────────────────────── */

function DiagPanel({ k, d }: { k: 0 | 1 | 2; d: ReturnType<typeof diagonalizeSteps> }) {
  const titles = ['x = (2/3)x1 + (1/3)x2', 'stretch: × 5 and × 2', 'add: Bx = (4, 2)']
  const labels = [
    'Plane with the eigenvector lines along (1, 1) and (1, −2), and the vector x = (1, 0) split into the pieces (2/3, 2/3) and (1/3, −2/3) on those lines',
    'Plane with the eigenvector lines and the two pieces stretched by 5 and by 2 into (10/3, 10/3) and (2/3, −4/3), with the original pieces as dotted ghosts',
    'Plane with the eigenvector lines and the stretched pieces (10/3, 10/3) and (2/3, −4/3) adding up to Bx = (4, 2), with x as a dotted ghost',
  ]
  const [s1, s2] = k === 0 ? d.split : d.stretched
  const x: Vec2 = [1, 0]
  return (
    <Panel title={titles[k]}>
      <Plane x={[-1, 4.5]} y={[-1.5, 4]} tickStep={1} maxHeight={300} label={labels[k]}>
        <SeriesLine p={[0, 0]} d={d.v1} series="lib-c1" dashed width={1.25} opacity={0.6} />
        <SeriesLine p={[0, 0]} d={d.v2} series="lib-c2" dashed width={1.25} opacity={0.6} />
        {k === 0 ? (
          <>
            <Segment a={s1} b={x} dashed className="stroke-ink-muted" width={1.25} />
            <Segment a={s2} b={x} dashed className="stroke-ink-muted" width={1.25} />
          </>
        ) : null}
        {k === 1 ? (
          <>
            <Arrow to={d.split[0]} muted dotted width={1.5} />
            <Arrow to={d.split[1]} muted dotted width={1.5} />
          </>
        ) : null}
        {k === 2 ? (
          <>
            <Arrow to={x} muted dotted width={1.5} />
            <Segment a={s1} b={d.sum} dashed className="stroke-ink-muted" width={1.25} />
            <Segment a={s2} b={d.sum} dashed className="stroke-ink-muted" width={1.25} />
          </>
        ) : null}
        <Arrow to={s1} series="lib-c1" width={2.5} />
        <Arrow to={s2} series="lib-c2" width={2.5} />
        {k === 0 ? <Arrow to={x} series="lib-ink" width={3} /> : null}
        {k === 2 ? <Arrow to={d.sum} series="lib-ink" width={3} /> : null}
        <PlaneText at={s1} series="lib-c1" anchor="end" offset={[-8, -6]}>{['(2/3)x1', '(10/3)x1', '(10/3)x1'][k]}</PlaneText>
        <PlaneText at={s2} series="lib-c2" anchor="start" offset={[8, 16]}>{['(1/3)x2', '(2/3)x2', '(2/3)x2'][k]}</PlaneText>
        {k === 0 ? <PlaneText at={x} anchor="start" className="fill-ink text-[13px] font-semibold" offset={[10, -6]}>x = (1, 0)</PlaneText> : null}
        {k === 2 ? <PlaneText at={d.sum} anchor="end" className="fill-ink text-[13px] font-semibold" offset={[-10, -8]}>Bx = (4, 2)</PlaneText> : null}
      </Plane>
    </Panel>
  )
}

function F113() {
  const d = useMemo(() => diagonalizeSteps(), [])
  return (
    <Fig
      id="f11-3"
      number="11.4"
      title="A = SΛS⁻¹ in three steps: split x along the eigenvectors, stretch each piece, add."
      note="The dashed lines are the eigenvector directions of B, with eigenvalues 5 (along (1, 1)) and 2 (along (1, −2)). The vector x = (1, 0) is split into pieces along these lines; B multiplies the first piece by 5 and the second by 2; adding the stretched pieces gives Bx = (4, 2). The only reason x turns is that the two pieces are stretched by different amounts."
    >
      <PanelGrid cols={3}>
        <DiagPanel k={0} d={d} />
        <DiagPanel k={1} d={d} />
        <DiagPanel k={2} d={d} />
      </PanelGrid>
      <Lines mono>
        <p>c = S⁻¹x = ({fmt(d.c[0], 3)}, {fmt(d.c[1], 3)}) = (2/3, 1/3)</p>
        <p>Λc = (5·{fmt(d.c[0], 3)}, 2·{fmt(d.c[1], 3)}) = ({fmt(5 * d.c[0], 3)}, {fmt(2 * d.c[1], 3)})</p>
        <p>S(Λc) = {pair(d.sum)} = Bx = {pair(d.direct)}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">eigenvector line along (1, 1), eigenvalue 5, and the pieces on it</LegendItem>
        <LegendItem series="lib-c2">eigenvector line along (1, −2), eigenvalue 2, and the pieces on it</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f11-4 ───────────────────────── */

function F114() {
  const pts: Vec2[] = useMemo(() => Array.from({ length: 15 }, (_, k) => [k, populationRatio(k)] as Vec2), [])
  return (
    <Fig
      id="f11-4"
      number="11.5"
      title="The juvenile-to-adult ratio zigzags towards the eigenvector ratio 2."
      note="Each point is the ratio of juveniles to adults in year k for the population of Worked example 11.7, starting with adults only. The dominant eigenvector (2, 1) fixes the long-run ratio 2; the eigenvalue −1 makes the ratio overshoot on alternate sides, and since the growing part is multiplied by 3/2 each year, the deviation fades like (2/3)^k."
    >
      <Plane
        equal={false}
        aspect={0.55}
        maxHeight={380}
        x={[-0.5, 14.5]}
        y={[0, 6.5]}
        tickStep={1}
        label={`Plot of the ratio of juveniles to adults for years k = 0 to 14: ${pts.map((p) => fmt(p[1], 2)).join(', ')}. The ratio zigzags around the horizontal line at 2, the eigenvector ratio, and the deviation shrinks.`}
      >
        <Segment a={[-0.5, 2]} b={[14.5, 2]} dashed className="stroke-ink-muted" width={1.5} />
        <PolyLine pts={pts} series="lib-c1" width={1.25} />
        {pts.map((p) => (
          <Dot key={p[0]} at={p} r={4} className="fill-[var(--lib-c1)]" />
        ))}
        <PlaneText at={[14.4, 2]} anchor="end" offset={[0, -14]} className="fill-ink-muted text-[12px]">eigenvector ratio 2 : 1</PlaneText>
        <PlaneText at={[0, 0]} anchor="start" offset={[10, -10]} className="fill-ink text-[12px]">start: adults only</PlaneText>
        <PlaneText at={[14.4, 4.4]} anchor="end" className="fill-ink-muted text-[12px]">deviation shrinks like (2/3)^k</PlaneText>
        <PlaneText at={[14.4, 0]} anchor="end" offset={[0, -8]} className="fill-ink-muted text-[12px] italic">year k</PlaneText>
        <PlaneText at={[2.2, 6.4]} anchor="start" offset={[0, 4]} className="fill-ink-muted text-[12px] italic">juveniles / adults</PlaneText>
      </Plane>
      <Lines mono>
        <p>r₀ … r₅ = {pts.slice(0, 6).map((p) => fmt(p[1], 4)).join(', ')}</p>
        <p>r₁₃ = {fmt(pts[13][1], 4)}, r₁₄ = {fmt(pts[14][1], 4)} → 2</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f11-5 ───────────────────────── */

function F115() {
  const vs = useMemo(() => fibonacciVectors(7), [])
  return (
    <Fig
      id="f11-5"
      number="11.6"
      title="Fibonacci vectors turn towards the golden-ratio eigenvector."
      note="The points are the Fibonacci vectors (F_{k+1}, F_k). Each splits into a part along the golden-ratio eigenvector (dashed c1 line) and a part along the second eigenvector (short c2 segments). The second part flips side and shrinks by 0.618 at every step, so the points line up with the dashed line and the ratio F_{k+1}/F_k approaches φ."
    >
      <Plane
        x={[-1, 14]}
        y={[-1, 9]}
        tickStep={1}
        maxHeight={440}
        label={`Plane with the Fibonacci vectors u0 to u6 = (1, 0), (1, 1), (2, 1), (3, 2), (5, 3), (8, 5), (13, 8) near the dashed line through (φ, 1) of slope 0.618. Short segments show the part of each vector along the second eigenvector (−0.618, 1); it alternates in sign and shrinks.`}
      >
        <SeriesLine p={[0, 0]} d={[PHI, 1]} series="lib-c1" dashed width={1.75} label="λ1 = φ ≈ 1.618" labelAt={0.5} labelAnchor="end" labelOffset={[-4, -12]} />
        <SeriesLine p={[0, 0]} d={[PSI, 1]} series="lib-c2" dashed width={1.75} />
        <PlaneText at={[0.7, -1]} series="lib-c2" anchor="start" offset={[8, -8]}>λ2 ≈ −0.618: direction (λ2, 1)</PlaneText>
        {vs.slice(4).map((v) => (
          <Arrow key={`a${v.k}`} to={v.u} muted width={1.25} />
        ))}
        {vs.map((v) => (
          <Segment key={`s${v.k}`} a={v.u} b={v.p} className="stroke-[var(--lib-c2)]" width={1.5} />
        ))}
        {vs.map((v) => (
          <Dot key={v.k} at={v.u} r={4.5} className="fill-ink" />
        ))}
        {vs.map((v) => (
          <PlaneText key={`l${v.k}`} at={v.u} anchor={v.k % 2 === 0 ? 'start' : 'end'} offset={v.k % 2 === 0 ? [8, 16] : [-8, -8]}>{`u${v.k}`}</PlaneText>
        ))}
      </Plane>
      <LegendList>
        {vs.map((v) => (
          <li key={v.k} className="font-mono">
            u{v.k} = ({v.u[0]}, {v.u[1]}); along line 1: {pair(v.p)}; the c2 segment has length {fmt(Math.hypot(v.u[0] - v.p[0], v.u[1] - v.p[1]), 3)}
          </li>
        ))}
      </LegendList>
    </Fig>
  )
}

export function Ch11Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f11-1':
      return <F111 />
    case 'i11-1':
      return <I111 />
    case 'f11-2':
      return <F112 />
    case 'f11-3':
      return <F113 />
    case 'f11-4':
      return <F114 />
    case 'f11-5':
      return <F115 />
    default:
      return null
  }
}
